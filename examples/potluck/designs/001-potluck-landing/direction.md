# Direction: Potluck landing page

> Design folder: designs/001-potluck-landing | Design: design.md | Tokens: tokens.css | Status: final | Date: 2026-12-29
> Constitution checked: v1.0.0 (rules from `.designkit/memory/constitution.md`)
> Every choice here is concrete and exists as a token in `tokens.css`. No adjectives without a value.

## 1. Direction summary

Paper Spoon reads as a recipe box on a kitchen table: cream page (`--color-bg` #F6F0E2), off-white cards (`--color-surface` #FFFCF4), dark ink text (`--color-text` #221C16, 14.84:1 on the page) and one brick-red accent (`--color-accent` #B0331A) used for the primary action, section rules, labels and ordinal numerals. Headings use Fraunces 700 at `--text-3xl` 44px on phone and `--text-5xl` 76px in the hero at 900px and wider; body copy uses Public Sans 400 and 600 at `--text-base` 17px with `--leading-relaxed` 1.62. All text is left-aligned, paragraphs cap at `--measure` 36rem, and hard 2px borders plus offset shadows replace glows. Motion is limited to `--duration-fast` 120ms and `--duration-base` 220ms color and shadow changes.

## 2. Color

| Token | Value | Used for | Contrast notes |
|-------|-------|----------|----------------|
| --color-bg | #F6F0E2 | Page background; saved card row fill | text 14.84:1; muted 6.83:1; accent 5.54:1; focus 7.57:1 |
| --color-surface | #FFFCF4 | Recipe card, box panel, plan cards, input; hover fill for nav links | text 16.44:1; muted 7.56:1; accent 6.14:1; success 7.77:1; danger 7.80:1; focus 8.39:1 |
| --color-surface-2 | #EBE0C8 | Tinted band for the box and footer; featured plan; disabled button fill; ghost hover; pressed nav link | text 12.87:1; muted 5.92:1; accent 4.81:1; focus 6.56:1 |
| --color-text | #221C16 | Body copy, headings, wordmark, ghost button, nav links, questions | 14.84:1 on bg; 16.44:1 on surface; 12.87:1 on surface-2; 9.20:1 on border |
| --color-text-muted | #5B5145 | Captions, fineprint, placeholders, card meta, plan terms, step and FAQ answers, disabled text | 6.83:1 on bg; 7.56:1 on surface; 5.92:1 on surface-2 |
| --color-border | #CDBE9F | Hairline dividers, dashed empty box, ghost pressed fill, disabled button border | Not used for text; text on it 9.20:1 |
| --color-border-strong | #221C16 | 2px outlines: cards, panels, input, ghost button, plans, footer top; color of the hover shadow | Same value as ink, drawn as a line |
| --color-accent | #B0331A | Primary button fill and border, text links, section labels, ordinal numerals, accent rules, FAQ marker | 5.54:1 on bg; 6.14:1 on surface; 4.81:1 on surface-2 |
| --color-accent-hover | #8A2512 | Primary hover fill, text-link hover, wordmark hover, nav hover text, question hover text | 8.70:1 on surface; accent-ink on it 8.51:1 |
| --color-accent-active | #6E1C0C | Primary pressed fill; pressed text links, wordmark, nav links, questions | 10.07:1 on bg; accent-ink on it 10.92:1 |
| --color-accent-ink | #FFF9EE | Text on the primary button in every state | 6.01:1 on accent; 8.51:1 on accent-hover; 10.92:1 on accent-active |
| --color-focus | #1D4F78 | 3px focus outline with 3px offset | 7.57:1 on bg; 8.39:1 on surface; 6.56:1 on surface-2 |
| --color-success | #275B36 | Success line under the box list | 7.77:1 on surface |
| --color-danger | #9A2317 | Error line under the form; border of an invalid field | 7.80:1 on surface |

Lowest text pair on the page: `--color-accent` on `--color-surface-2` at 4.81:1 (section/plan labels on tinted cards). No text pair is below 4.5:1. No pure #000000 or #FFFFFF is used.

## 3. Type

- Display family: `Fraunces`, fallbacks: `"Iowan Old Style", "Palatino Linotype", Georgia, serif`; source: self-hosted `after/fonts/fraunces-700.woff2` (OFL 1.1, see `FONTS.md`); weights: `--weight-bold` 700.
- Body family: `Public Sans`, fallbacks: `"Helvetica Neue", Arial, sans-serif`; source: self-hosted `after/fonts/public-sans-400.woff2` and `after/fonts/public-sans-600.woff2` (OFL 1.1, see `FONTS.md`); weights: `--weight-regular` 400, `--weight-semibold` 600.

| Token | Size | Line height | Tracking | Weight | Used for |
|-------|------|-------------|----------|--------|----------|
| --text-xs | 13px (0.8125rem) | --leading-normal 1.5 | --tracking-wide 0.09em | 600 | Section labels, card tab and meta, caption, plan flag, footer copyright |
| --text-sm | 15px (0.9375rem) | --leading-normal 1.5 | 0 | 400–600 | Nav links, button small, fineprint, form label, messages, plan terms, empty body, item meta, pricing note, footer line, price suffix |
| --text-base | 17px (1.0625rem) | --leading-relaxed 1.62 (normal 1.5 in controls) | 0 | 400–600 | Body copy, buttons, input |
| --text-lg | 20px (1.25rem) | --leading-relaxed 1.62 (snug 1.15 on card note) | 0 | 400–700 | Hero lede, card note, plan names, saved card title |
| --text-xl | 24px (1.5rem) | --leading-snug 1.15 | 0 (wordmark and titles), 0 (marker) | 600–700 | Wordmark, step titles, empty-state title, question rows (700) and their +/− marker (600) |
| --text-2xl | 32px (2rem) | --leading-snug 1.15 | --tracking-tight -0.025em | 700 | Section h2 below 900px |
| --text-3xl | 44px (2.75rem) | --leading-snug 1.15 for h2 and plan price; tight 1.02 for h1 on phone and card title | --tracking-tight | 700 | h1 below 900px, section h2 at 900px+, recipe card title, plan price |
| --text-4xl | 56px (3.5rem) | --leading-tight 1.02 | --tracking-tight | 700 | Step ordinal numerals |
| --text-5xl | 76px (4.75rem) | --leading-tight 1.02 | --tracking-tight | 700 | h1 at 900px+ |

- Leading tokens: `--leading-tight` 1.02 (h1, step ordinals, plan price); `--leading-snug` 1.15 (h2, h3, wordmark, card title and note, empty title, item title, plan name, question rows); `--leading-normal` 1.5 (links, controls, labels, messages, list rows, terms, captions); `--leading-relaxed` 1.62 (body, lede, empty body, step and FAQ paragraphs).
- Tracking tokens: `--tracking-tight` -0.025em on all display headings; `--tracking-wide` 0.09em on uppercase labels, card tab and plan flag.
- Weight tokens: `--weight-regular` 400, `--weight-semibold` 600, `--weight-bold` 700.
- Sizes never go below 13px. The `@font-face` weight descriptors (400, 600, 700) match these three weight tokens.

## 4. Spacing

Base unit 4px. `--gutter` handles page margins; spacing tokens handle rhythm inside and between blocks.

| Token | Value | Used for |
|-------|-------|----------|
| --space-1 | 4px (0.25rem) | Gap between a title and its meta line; wrap gaps in nav and footer; underline offset of the text link |
| --space-2 | 8px (0.5rem) | Nav link gaps; card head wrap gap; plan list row gap; ingredient row padding; empty title margin; item title margin; step body top padding; small button block padding |
| --space-3 | 12px (0.75rem) | Header block padding; form row gap; hero action gaps on phone; saved list gap; form message top margin; plan gap; small button inline padding |
| --space-4 | 16px (1rem) | Section label bottom margin; card list block padding; empty box padding; saved card padding; input inline padding; question row gap; h2 bottom margin; question row block padding; small button inline padding |
| --space-5 | 24px (1.5rem) | h1 bottom margin; hero action horizontal gap; card list block margins; box top margin and padding; step block padding; pricing note top margin; try panel padding; plan gap on phone; footer gaps |
| --space-6 | 32px (2rem) | Recipe card padding; plan card padding; section head bottom margin; plan gap at 900px+; step column gap at 900px+; hero and try grid gap on phone; footer bottom padding |
| --space-7 | 48px (3rem) | Hero top padding on phone; box band block padding on phone; footer top padding |
| --space-8 | 64px (4rem) | Hero bottom padding; box band block padding at 900px+; section block padding for How it works, Pricing, Questions; hero and try grid gap at 900px+ |
| --space-9 | 88px (5.5rem) | Hero top padding at 900px+ |

## 5. Radii, borders, shadows

| Token | Value | Used for |
|-------|-------|----------|
| --radius-sm | 3px | Buttons, nav link hit areas, input, empty box, saved list rows |
| --radius-md | 6px | Recipe card, box panel, plan cards |
| --border-hair | 1px | Dividers: header bottom, card head, ingredient rows, box band edges, box internal rule, pricing and questions top, question rows, saved row border |
| --border-strong | 2px | Outlines: primary and ghost buttons, recipe card, box panel, input, dashed empty box, steps top rule, plan cards, questions list top rule, footer top border; underline of the text link |
| --border-rule | 3px | Focus outline, section label top rule, card note left rule, featured plan top rule, hovered text-link underline |
| --shadow-card | 6px 6px 0 rgba(34, 28, 22, 0.14) | Recipe card and box panel |
| --shadow-lift | 2px 2px 0 var(--color-border-strong) | Primary button on hover |

## 6. Motion

| Token | Value | Used for |
|-------|-------|----------|
| --duration-fast | 120ms | Color, background-color and border-color transitions on buttons, links, wordmark, question rows and input |
| --duration-base | 220ms | box-shadow transition on the primary button |
| --ease-out | cubic-bezier(0.22, 1, 0.36, 1) | Easing for every transition |

- Reduced motion (`prefers-reduced-motion: reduce`): `*, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }`. There are no keyframe animations, loops, parallax or scroll effects anywhere.
- No transform movement: buttons and links never move or scale; only colors and the hard hover shadow change.

## 7. Grid and breakpoints

- Container: `--container-max` 74rem (1184px), centered with `margin-inline: auto`; inline padding `--gutter` `clamp(1.25rem, 4vw, 3rem)` = 20px at 360px, 28.8px at 720px, 48px at 1200px and wider.
- Measure: `--measure` 36rem (576px) caps the hero lede, section heads, box intro paragraph, step paragraphs and FAQ answers.
- Controls: `--tap-min` 2.75rem (44px) minimum height; `--focus-offset` 3px outline offset.
- Breakpoints (plain px in media queries; custom properties cannot be used there):
  - **360px** min phone: one column everywhere; h1 44px, section h2 32px; form field and button stacked.
  - **640px** wide phone: form row becomes one row (field flexes, button auto width); plan call-to-action stops stretching full width.
  - **900px** two-column desktop: hero and box grids become two columns; h1 76px; section h2 44px; hero top padding 88px; box band padding 64px; step rows get 32px gap and 32px padding; plan cards in two columns; footer two columns with the copyright on its own row. A parallel `max-width: 899px` rule collapses both grids for engines that read that form.
  - **1200px**: layout cap reached; gutter stays 48px, content 1184px centered.
  - **1440px** wide check: no new rules; content stays 1184px centered, 48px gutter and page margins.
- Columns and alignment: hero `minmax(0, 1.05fr) minmax(0, 0.95fr)`; box `minmax(0, 0.9fr) minmax(0, 1.1fr)`; step row `auto minmax(0, 1fr)`; plans `repeat(2, minmax(0, 1fr))`; footer `minmax(0, 1fr) auto`. Text is left-aligned everywhere; the only `text-align: center` is the label inside `.button`.

## 8. Layout by section

### 1. Header (P1)

- Desktop (>= 900px): one row inside `.wrap`: wordmark left with `margin-right: auto`, three nav links, ghost small button "Start a recipe box" at the right edge. `--space-3` block padding, `--border-hair` bottom border on `--color-border`, page background.
- Phone (360px): flex-wrap. Wordmark on the first row, nav links wrap on the next row with `--space-1` / `--space-2` gaps, ghost button on a following row. Every item is at least `--tap-min` 44px tall.
- Ties to: CP-001, IX-009, IX-010.

### 2. Hero with sample recipe card (P1)

- Desktop (>= 900px): two columns 1.05fr / 0.95fr, `--space-8` 64px gap, vertically centered, padding `--space-9` 88px top and `--space-8` 64px bottom. Left: kicker label with 3px accent rule, h1 `--text-5xl` 76px / 1.02, lede `--text-lg` 20px capped at `--measure`, action row (primary button + underlined text link), fineprint. Right: recipe card with `--color-surface`, 2px ink border, `--radius-md`, `--shadow-card`, `--space-6` 32px padding; card head (accent tab + muted meta) over a hairline; title `--text-3xl`; five ingredient rows divided by hairlines; note in Fraunces 20px with a 3px accent left rule; caption `--text-xs` below the card.
- Phone (360px): one column, copy first then card; top padding 48px, bottom 64px; h1 44px; actions wrap with `--space-3` / `--space-5` gaps and 44px min height; card padding 32px; ingredients and note wrap inside the card.
- Ties to: CP-002, CP-003, CP-004, CP-005, VR-001, VR-002, VR-003, VR-004, VR-005, IX-006, IX-010.

### 3. The box (P1)

- Desktop (>= 900px): tinted band `--color-surface-2` with hairline top and bottom borders, 64px block padding. Two columns 0.9fr / 1.1fr with 64px gap: intro left (label, h2 44px capped at `--measure`, paragraph); box panel right: `--color-surface`, 2px ink border, `--radius-md`, `--shadow-card`, `--space-5` 24px padding. Inside: form label, one row with field (flex) and primary button (auto), error line, success line, then the box area separated by a hairline: empty state dashed box, saved list, or both list and success line.
- Phone (360px): one column, 48px block padding; intro then panel; field and button stack full width with `--space-3` gap; panel padding 24px; dashed empty box padding 16px; saved rows padding 16px.
- Ties to: CP-006, VR-006, IX-001, IX-002, IX-003, IX-004, IX-005, IX-007, ST-001, ST-002, ST-003, ST-004, ST-005, ST-006, ST-007.

### 4. How it works (P2)

- Desktop (>= 900px): inside `.wrap`, 64px block padding. Section head: label, h2 44px capped at `--measure`, 32px bottom margin. Ordered list with a 2px ink top border; three rows, each `auto minmax(0, 1fr)` with 32px gap and 32px block padding, hairline bottom border; ordinal in Fraunces 56px accent; title 24px Fraunces; paragraph 17px muted capped at `--measure`.
- Phone (360px): same ruled rows; 24px block padding per row, 8px gap between ordinal and text; section h2 32px; paragraph wraps in the remaining column.
- Ties to: CP-007, VR-007, VR-010.

### 5. Pricing (P3)

- Desktop (>= 900px): inside `.wrap`, 64px block padding, hairline top border. Section head as above. Two plan cards in one row, 32px gap: each `--color-surface`, 2px ink border, `--radius-md`, 32px padding, flex column with 12px gaps. Featured Family Table: 3px accent top rule, `--color-surface-2` fill, flag label, filled accent button. The Box: outlined ghost button. Price 44px Fraunces; bullets with an accent em-dash marker; call-to-action pinned to the bottom; sample-content note 15px muted below the cards.
- Phone (360px): one column with The Box first and Family Table second, 24px gap; cards 32px padding; each call-to-action stretches full width below 640px.
- Ties to: CP-008, VR-008.

### 6. Questions (P3)

- Desktop (>= 900px): inside `.wrap`, 64px block padding, hairline top border. Section head, then a native disclosure list with a 2px ink top border. Each row: summary in Fraunces 24px with 16px block padding, 44px min height and a "+" marker in accent at the right edge; hairline bottom border; open rows show the answer in muted 17px capped at `--measure` with 24px bottom margin.
- Phone (360px): same full-width rows; questions wrap to two or three lines; the marker stays at the right edge.
- Ties to: CP-009, VR-009, IX-008, ST-008.

### 7. Footer (P3)

- Desktop (>= 900px): tinted band `--color-surface-2` with a 2px ink top border, 48px top and 32px bottom padding. Grid `minmax(0, 1fr) auto`: brand (wordmark) and tagline on the left, four links in a row on the right; copyright line `--text-xs` muted spans both columns.
- Phone (360px): one column with 24px gaps: wordmark, tagline, links wrapped in rows with 44px-tall hit areas, copyright.
- Ties to: CP-010, VR-010, VR-011, IX-009, IX-010.

## 9. Components and states

### Button (primary): `.button`

| State | Background | Text | Border | Shadow | Transform |
|-------|------------|------|--------|--------|-----------|
| default | --color-accent | --color-accent-ink | --border-strong solid --color-accent | none | none |
| hover | --color-accent-hover | --color-accent-ink | --border-strong solid --color-accent-hover | --shadow-lift | none |
| focus-visible | as default/hover | as default/hover | as default/hover | as default/hover | outline --border-rule solid --color-focus, offset --focus-offset |
| active | --color-accent-active | --color-accent-ink | --border-strong solid --color-accent-active | none | none |
| disabled | --color-surface-2 | --color-text-muted | --border-strong solid --color-border | none | none; cursor not-allowed (5.92:1) |
| loading | n/a: no async action on the page | | | | |
| empty / error | n/a: form messages carry empty and error | | | | |

### Button (ghost) and small size: `.button--ghost`, `.button--small`

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | transparent | --color-text | --border-strong solid --color-border-strong | none | Small: block padding --space-2, inline --space-4, text --text-sm |
| hover | --color-surface-2 | --color-text | --border-strong solid --color-border-strong | none | |
| focus-visible | unchanged | unchanged | unchanged | unchanged | outline --border-rule solid --color-focus, offset --focus-offset |
| active | --color-border | --color-text | --border-strong solid --color-border-strong | none | 9.20:1 |
| disabled | --color-surface-2 | --color-text-muted | --border-strong solid --color-border | none | Shared `.button:disabled` rule |
| loading / empty / error | n/a: no async action, no content state | | | | |

### Text link: `.text-link` (hero "See how it works")

| State | Background | Text | Notes |
|-------|------------|------|-------|
| default | transparent | --color-accent | Underline --border-strong, offset --space-1, min-height --tap-min |
| hover | transparent | --color-accent-hover | Underline --border-rule |
| focus-visible | transparent | --color-accent | Outline --border-rule solid --color-focus, offset --focus-offset |
| active | transparent | --color-accent-active | |
| disabled / loading / empty / error | n/a: static link | | |

### Nav and footer links: `.site-nav a`, `.site-footer a`

| State | Background | Text | Notes |
|-------|------------|------|-------|
| default | transparent | --color-text | --text-sm 600, padding --space-2 / --space-3, radius --radius-sm, min-height --tap-min |
| hover | --color-surface | --color-accent | |
| focus-visible | unchanged | unchanged | Outline --border-rule solid --color-focus, offset --focus-offset |
| active | --color-surface-2 | --color-accent-active | |
| disabled / loading / empty / error | n/a: static links | | |

### Wordmark: `.wordmark`

| State | Background | Text | Notes |
|-------|------------|------|-------|
| default | transparent | --color-text | Fraunces --text-xl 700, --tracking-tight, min-height --tap-min |
| hover | transparent | --color-accent | |
| focus-visible | transparent | --color-text | Outline --border-rule solid --color-focus, offset --focus-offset |
| active | transparent | --color-accent-active | |
| disabled / loading / empty / error | n/a: static link | | |

### Recipe card: `.recipe-card`

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | --color-surface | --color-text | --border-strong solid --color-border-strong | --shadow-card | radius --radius-md; padding --space-6; tab accent --text-xs; meta muted --text-xs; title Fraunces --text-3xl; rows divided by --border-hair; note Fraunces --text-lg with --border-rule left rule |
| hover / focus-visible / active / disabled / loading / empty / error | n/a: static sample content, not interactive | | | | |

### Form field: `.recipe-form__input`

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| default | --color-surface | --color-text | --border-strong solid --color-border-strong | radius --radius-sm; min-height --tap-min; padding --space-3 / --space-4; text --text-base |
| placeholder | --color-surface | --color-text-muted at full opacity | same | 7.56:1 on surface |
| hover | --color-surface | --color-text | --border-strong solid --color-accent | |
| focus-visible | --color-surface | --color-text | unchanged | outline --border-rule solid --color-focus, offset --focus-offset |
| invalid (`aria-invalid="true"`) | --color-surface | --color-text | --border-strong solid --color-danger | Error line shown below the form |
| disabled | n/a: the field is never disabled; adding turns off on the button instead | | | |
| loading | n/a: no async action | | | |
| error | --color-surface | --color-text | danger border | Error line --color-danger 15px 600, 7.80:1 on surface (ST-002, ST-003) |

### Box panel, list, messages: `.try__panel`, `.box`, `.box__empty`, `.box__item`, `.form-message`

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| default | --color-surface | --color-text | --border-strong solid --color-border-strong | radius --radius-md, --shadow-card, padding --space-5; box area separated by --border-hair top rule with --space-5 top margin and padding |
| empty | --color-surface | title --color-text; body --color-text-muted | --border-strong dashed --color-border | padding --space-4; title Fraunces --text-xl; body --text-sm (ST-001) |
| success | --color-surface | --color-success | none | 15px 600, 7.77:1 on surface (ST-004); row: background --color-bg, --border-hair border, radius --radius-sm, padding --space-4, title Fraunces --text-lg, meta muted --text-sm |
| error | --color-surface | --color-danger | invalid field above | 7.80:1 on surface (ST-002, ST-003) |
| disabled | button state above | | | Submit disabled after 3 cards; success line adds the demo limit (ST-005) |
| loading | n/a: local add only, no network request (ST-006) | | | |

### Section label and section head: `.kicker`, `.section-num`, `.section-head`

| State | Background | Text | Notes |
|-------|------------|------|-------|
| default | transparent | --color-accent | Label 13px 600 uppercase, --tracking-wide, 3px accent top rule, padding-top --space-2, margin-bottom --space-4 (4.81:1 on surface-2, 5.54:1 on bg); head capped at --measure with --space-6 bottom margin; h2 32px below 900px, 44px at 900px+ |
| hover / focus-visible / active / disabled / loading / empty / error | n/a: static text | | |

### Plan card: `.plan`, `.plan--featured`, `.plan__cta`

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| default | --color-surface | --color-text | --border-strong solid --color-border-strong | radius --radius-md, padding --space-6, gap --space-3; price 44px Fraunces; bullets with accent em-dash marker |
| featured | --color-surface-2 | --color-text | border as default plus border-top --border-rule solid --color-accent | filled accent call-to-action |
| hover / focus-visible / active / disabled / loading / empty / error | n/a on the card: static; its call-to-action uses the button states above | | | |

### Question row: `.faq details`, `.faq summary`

| State | Background | Text | Notes |
|-------|------------|------|-------|
| closed | transparent | --color-text; marker --color-accent | Summary Fraunces --text-xl 700, padding-block --space-4, min-height --tap-min, marker "+" --text-xl 600; rows divided by --border-hair |
| open | transparent | question --color-text; answer --color-text-muted | Marker "−"; answer 17px capped at --measure, margin-bottom --space-5 |
| hover | transparent | --color-accent | |
| focus-visible | transparent | --color-text | Outline --border-rule solid --color-focus, offset --focus-offset |
| active | transparent | --color-accent-active | |
| disabled / loading / empty / error | n/a: static answers | | |

## 10. Phone behavior (360px)

- **Global:** `.wrap` has 20px inline padding (`--gutter` = 1.25rem); every section is one column. Nothing is hidden at 360px for layout; the saved list is hidden only while the box is empty. Every control has min-height `--tap-min` 44px.
- **Header:** flex-wrap: wordmark row (44px tall), nav links wrap with `--space-1` / `--space-2` gaps (44px tall each), ghost button on its own row (44px tall). Header padding `--space-3` block.
- **Hero:** padding 48px top / 64px bottom (`--space-7` / `--space-8`); kicker, h1 `--text-3xl` 44px at 1.02, lede 20px, actions wrapped with `--space-3` row gap and `--space-5` column gap, fineprint 15px; then the recipe card (padding 32px, title 44px, ingredient rows wrap, note 20px, caption 13px). Grid gap `--space-6` 32px between copy and card.
- **The box:** band padding 48px block; intro (label, h2 32px, paragraph) then panel padding 24px; field and primary button stacked full width with `--space-3` gap; error and success lines 15px; empty dashed box padding 16px; saved rows padding 16px. All states ST-001 to ST-007 work at 360px.
- **How it works:** padding 64px block; label, h2 32px, then ruled rows with 24px block padding and 8px gap; ordinal 56px stays left of the text; title 24px and paragraph wrap in the remaining column (`minmax(0, 1fr)`).
- **Pricing:** padding 64px block; cards stacked with 24px gap, The Box first; card padding 32px; price 44px; each call-to-action is full width below 640px and min-height 44px.
- **Questions:** padding 64px block; full-width rows; summary 24px with 16px block padding and 44px min height; question wraps; marker stays at the right edge; answer paragraph wraps inside the row.
- **Footer:** padding 48px top / 32px bottom; single column with 24px gaps; links wrap with 44px-tall hit areas; copyright 13px.

## 11. Constitution check gate

| Rule | Requirement (short) | Result | Evidence |
|------|---------------------|--------|----------|
| C-001 | Real content in the first viewport, no abstract art | Pass | Hero shows the CP-005 recipe card (`.recipe-card`, `--color-surface`, `--shadow-card`) as HTML text; no `img`, no `svg`, no illustration is planned. |
| C-002 | Warm paper palette, one brick-red accent; no purple/blue gradients, glass or near-black | Pass | Only `--color-bg` #F6F0E2, `--color-surface` #FFFCF4, `--color-surface-2` #EBE0C8, `--color-text` #221C16, `--color-accent` #B0331A; no gradient, no `backdrop-filter`, no #000000/#FFFFFF token. |
| C-003 | Left-aligned headings and body, 36rem measure | Pass | All blocks inherit `text-align: left`; the only centered rule is the label inside `.button`; `--measure` 36rem caps ledes, section heads, intro, step and FAQ paragraphs. |
| C-004 | Two families: display serif + text sans; never one | Pass | `--font-display` Fraunces for h1, h2, h3, wordmark, card and question text; `--font-body` Public Sans for body, controls and labels. |
| A-001 | Contrast 4.5:1 body, 3:1 large | Pass | Computed pairs: lowest text pair 4.81:1 (accent on surface-2, 13px label); body pairs 14.84:1, 16.44:1, 12.87:1, 7.56:1, 5.92:1; placeholder 7.56:1; messages 7.77:1 and 7.80:1. Every pair at least 4.5:1. |
| A-002 | No horizontal scroll at 360 and 1440 | Pass | All grids collapse to `minmax(0, 1fr)` below 900px; images and SVG none; long saved titles use `overflow-wrap: anywhere`; controls are full width or wrap. |
| A-003 | Tap targets at least 44x44 at 360 | Pass | `--tap-min` 2.75rem is the min-height of `.button`, `.text-link`, `.wordmark`, nav/footer links, `.recipe-form__input`, `.faq summary`; nav links also have inline padding 12px and flex growth inside the wrap. |
| A-004 | 200% zoom, no clipping or sideways scroll | Pass | Layout is fluid: `--container-max` 74rem, `minmax(0, …)` grids, `overflow-wrap: anywhere` on saved titles, no fixed widths in px except media queries and token values; at 200% the 1440px window lays out at 720px (still above 640px) with fluid columns. |
| A-005 | Visible focus: at least 2px outline, 3:1, never removed without replacement | Pass | `:where(a, button, input, summary):focus-visible { outline: var(--border-rule) solid var(--color-focus); outline-offset: var(--focus-offset); }` = 3px #1D4F78; 7.57:1 on bg, 8.39:1 on surface, 6.56:1 on surface-2. |
| A-006 | One h1, logical headings, landmarks, named controls | Pass | One h1 in the hero; h2 per section; h3 for steps and plan names; `header`, `nav aria-label`, `main`, `footer`, `nav aria-label` in footer; every control has visible text or a `label for`. |
| A-007 | Reduced motion turns off non-essential motion | Pass | `@media (prefers-reduced-motion: reduce)` sets `transition: none !important; animation: none !important; scroll-behavior: auto !important`; no animations are defined. |
| A-008 | Empty and error states designed; loading and disabled where possible | Pass | Empty ST-001, errors ST-002 and ST-003, success ST-004, disabled ST-005 and field states ST-007 are designed with copy; loading ST-006 is n/a because the demo box adds locally with no network. |
| S-01 | No purple or blue gradient hero | Pass | Hero background is solid `--color-bg` #F6F0E2; no `linear-gradient` or `radial-gradient` appears in `tokens.css` or planned CSS. |
| S-02 | No three icon cards in a row | Pass | How it works is a ruled numbered list (`.steps`, `.step`); there are no icon cards and no 3-column grid anywhere. |
| S-03 | No fake stat cards | Pass | No numbers with user or rating labels. The only numbers are the plan prices $0 and $4/month, marked "sample content" in CP-008. |
| S-04 | No emoji in headings, buttons or titles | Pass | Copy in CP-001 to CP-010 contains no emoji or sparkle glyph; markers are text "+", "−" and an em-dash. |
| S-05 | Not everything centered | Pass | Every text block is left-aligned; only button labels center inside their own box. |
| S-06 | No glass blur panels | Pass | No `backdrop-filter`, no translucent white cards, no alpha surfaces; cards are opaque `--color-surface`. |
| S-07 | Not Inter as the only font | Pass | Fraunces (headings) and Public Sans (body, controls) are both self-hosted; no Inter file exists in `after/`. |
| S-08 | No gradient logo wordmark | Pass | Wordmark is plain text in `--color-text`, Fraunces 700; no `background-clip: text`. |
| S-09 | No filler copy | Pass | CP-001 to CP-010 name the product, the card, the box, prices and limits; none of the S-09 phrases appear. |
| S-10 | No generic stock hero art | Pass | The hero shows a real HTML recipe card (CP-005); no illustration, no rocket, no blob, no stock photo. |
| S-11 | No default Tailwind indigo/slate palette | Pass | Palette is #F6F0E2, #FFFCF4, #EBE0C8, #221C16, #5B5145, #CDBE9F, #B0331A, #8A2512, #6E1C0C, #FFF9EE, #1D4F78, #275B36, #9A2317; none of #6366f1, #8b5cf6, #4f46e5, #0f172a, #64748b, #e2e8f0, #94a3b8, #f8fafc. |
| S-12 | No pill badge eyebrow above the title | Pass | The kicker "A family recipe box" is plain uppercase text with a 3px top rule; no capsule shape, no badge fill, no emoji. |

### Violations

None.

## 12. Token map

| Token | Used by |
|-------|---------|
| --color-bg | `body` background; saved card row background (`.box__item`) |
| --color-surface | Recipe card, box panel, plan cards, input, nav and footer link hover fill |
| --color-surface-2 | Box band, footer band, featured plan, ghost hover, pressed nav and footer links, disabled button fill |
| --color-text | Body, headings, ghost button, nav and footer links, wordmark, question rows |
| --color-text-muted | Fineprint, captions, card meta, plan terms, pricing note, empty body, saved meta, step and FAQ paragraphs, disabled button text, footer line and copyright |
| --color-border | Header bottom, card head, ingredient rows, band edges, box internal rule, section top borders, question rows, saved row border, dashed empty box, disabled button border, ghost pressed fill |
| --color-border-strong | 2px outlines on buttons, recipe card, box panel, input, empty box, plans, steps top rule, questions list top rule, footer top border; color of `--shadow-lift` |
| --color-accent | Primary button fill and border, text link, section labels and rules, card tab, card note rule, step ordinals, plan flag and list markers, question marker, question hover text |
| --color-accent-hover | Primary button hover fill and border, text link hover, wordmark hover, nav and footer link hover text, question hover text |
| --color-accent-active | Primary button pressed fill and border; text link, wordmark, nav and footer links, question rows when pressed |
| --color-accent-ink | Primary button text in default, hover, focus-visible and active states |
| --color-focus | 3px focus outline on links, buttons, input and question rows |
| --color-success | Success line under the box list |
| --color-danger | Error lines under the form; border of the invalid input |
| --font-display | h1, h2, h3, wordmark, recipe card title and note, plan names and prices, step ordinals, empty title, saved title, question rows |
| --font-body | Body, buttons, input, labels, nav and footer links, form messages, plan price suffix, FAQ +/− marker |
| --text-xs | Section labels and kicker, card tab and meta, hero caption, plan flag, footer copyright |
| --text-sm | Nav and footer links, small button, fineprint, form label, form messages, plan terms, pricing note, empty body, saved meta, footer line, price suffix |
| --text-base | Body copy, buttons, input |
| --text-lg | Hero lede, card note, plan names, saved card title |
| --text-xl | Wordmark, step titles, empty title, question rows, FAQ +/− marker |
| --text-2xl | Section h2 below 900px |
| --text-3xl | h1 below 900px, recipe card title, section h2 at 900px+, plan price |
| --text-4xl | Step ordinal numerals |
| --text-5xl | h1 at 900px+ |
| --leading-tight | h1, step ordinals, plan price |
| --leading-snug | h2, h3, wordmark, card title and note, empty title, saved title, plan name, question rows |
| --leading-normal | Nav and footer links, buttons, input, labels, messages, ingredient rows, plan list, plan terms, captions, tab, meta, flags, footer copyright, pricing note |
| --leading-relaxed | Body, hero lede, empty body, step paragraphs, FAQ answers, try intro copy |
| --tracking-tight | h1, h2, h3, wordmark, card title, empty title, saved title, step ordinals, plan price |
| --tracking-wide | Section labels, card tab, plan flag |
| --weight-regular | Body, input, plan price suffix |
| --weight-semibold | Section labels, buttons, nav and footer links, card tab, plan flag, form messages, FAQ marker |
| --weight-bold | Headings, wordmark, card title and note, step ordinals, plan names and prices, empty title, saved title, question rows |
| --space-1 | Saved title margin; wrap gaps in nav and footer; underline offset of text links |
| --space-2 | Nav gaps, card head wrap gap, ingredient row padding, empty title margin, footer wordmark margin, step body top padding, small button block padding, plan list row gap |
| --space-3 | Header block padding, form row gap, hero action row gap, saved list gap, message top margin, plan gap, small button inline padding |
| --space-4 | Section label bottom margin, card list block padding, empty box padding, saved row padding, input inline padding, question row gap, question row block padding, h2 bottom margin, small button inline padding |
| --space-5 | h1 bottom margin, hero action column gap, card list block margins, box top margin and padding, step block padding, plan gap on phone, pricing note top margin, try panel padding, footer grid gaps, FAQ answer bottom margin |
| --space-6 | Recipe card and plan padding, section head bottom margin, hero and try grid gap on phone, step row padding and column gap at 900px+, plan gap at 900px+, footer bottom padding |
| --space-7 | Hero top padding on phone, box band block padding on phone, footer top padding |
| --space-8 | Hero bottom padding, hero and try grid gap at 900px+, box band block padding at 900px+, How it works / Pricing / Questions block padding |
| --space-9 | Hero top padding at 900px+ |
| --radius-sm | Buttons, nav links, input, empty box, saved rows |
| --radius-md | Recipe card, box panel, plan cards |
| --border-hair | Hairline dividers listed in section 5 |
| --border-strong | 2px outlines, button borders, text link underline, top rule of steps, plans, questions list and footer |
| --border-rule | Focus outline, section label top rule, card note left rule, featured plan top rule, hovered text-link underline |
| --shadow-card | Recipe card, box panel |
| --shadow-lift | Primary button hover |
| --duration-fast | Color, background-color and border-color transitions on buttons, links, wordmark, question rows and input |
| --duration-base | box-shadow transition on the primary button |
| --ease-out | Easing of every transition |
| --container-max | `.wrap` max width 74rem |
| --gutter | `.wrap` inline padding `clamp(1.25rem, 4vw, 3rem)` |
| --measure | Max width of hero lede, section heads, box intro paragraph, step paragraphs and FAQ answers |
| --tap-min | Min height of buttons, text link, wordmark, nav and footer links, input and question rows |
| --focus-offset | Outline offset on every focus-visible rule |
