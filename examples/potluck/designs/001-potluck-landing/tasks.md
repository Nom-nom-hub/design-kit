# Tasks: Potluck landing page

> Design folder: designs/001-potluck-landing | Inputs: design.md, direction.md, tokens.css, constitution | Date: 2026-12-29
> Rules: build from `tokens.css` only. Work in order, phase by phase. Tick a task only after its check passes.
> App files: `after/index.html`, `after/styles.css`, `after/app.js`. Fonts: `after/fonts/fraunces-700.woff2`, `public-sans-400.woff2`, `public-sans-600.woff2` (already self-hosted, see `FONTS.md`).

## Phase 1: P1 (hero and main action; ships alone first)

- [x] T-001 Create the page shell in `after/index.html`: doctype, `lang="en"`, viewport meta, title, description, link to `../designs/001-potluck-landing/tokens.css`, link to `styles.css`, deferred `app.js`. Check: page loads with 0 console errors and the tokens stylesheet resolves. [VR-002, VR-003]
- [x] T-002 `[P]` Build the base layer in `after/styles.css`: `@font-face` for Fraunces 700 and Public Sans 400/600 from `fonts/`, box-sizing reset, body colors and type, `.wrap` container, `:focus-visible` outline, reduced-motion rule. Check: token audit clean; focus outline is 3px `--color-focus` with `--focus-offset` 3px. [VR-002, VR-003, VR-004, IX-007, A-005, A-007]
- [x] T-003 Build the header in `after/index.html`: wordmark, primary nav with three links, ghost small action "Start a recipe box". Check: 4 controls, each at least 44px tall at 360px. [CP-001, IX-009, IX-010]
- [x] T-004 Build the hero copy in `after/index.html`: kicker, h1, lede, primary action "Start a recipe box — free", text link "See how it works", fineprint. Check: copy matches CP-002 to CP-004; one h1 on the page. [CP-002, CP-003, CP-004, VR-001, VR-003, IX-009]
- [x] T-005 Build the sample recipe card in `after/index.html`: figure with tab, meta, title, five ingredient rows, note and caption. Check: card shows CP-005 exactly; no `img` or extra `svg` art. [CP-005, VR-005]
- [x] T-006 Build "The box" section in `after/index.html`: label, h2, intro paragraph; form with label, field (placeholder, `aria-describedby`), submit button, hidden error and success lines; box area with visible empty state and hidden list. Check: empty state visible on load; error, success and list hidden. [CP-006, VR-006, ST-001, ST-006, ST-007]
- [x] T-007 `[P]` Build the box logic in `after/app.js`: validation (empty, short non-link), add card with title (plain text or "Link from host"), list row markup, success line, clear error on input, disable at 3 cards, focus back to the field. Check: empty and short submits show the exact ST-002 and ST-003 copy; three adds fill the list and disable the button with the ST-005 line. [IX-001, IX-002, IX-003, IX-004, IX-005, ST-002, ST-003, ST-004, ST-005, ST-006]
- [x] T-008 Build the P1 styles in `after/styles.css`: header, hero grid, kicker and section label, recipe card, box band and panel, form field and button, empty box, saved list rows, messages, 640px form row, 900px hero and box grids. Check: hero is two columns at 1440px and one column at 360px; no raw values outside tokens. [VR-001, VR-002, VR-003, VR-004, VR-005, VR-006, IX-006, IX-010, ST-007]
- [x] T-009 Run the P1 phone pass at 360px and 1440px on `after/styles.css` and `after/index.html`: wrap gaps, full-width form controls below 640px, tap heights, `overflow-wrap` on saved titles. Check: scrollWidth 360 at 360px and 1440 at 1440px; every visible control at least 44x44 at 360px. [VR-001, VR-004, IX-007, A-001, A-002, A-003, A-004, A-006]

## Phase 2: P2

- [x] T-010 Build "How it works" in `after/index.html`: label, h2, ordered list of three steps with ordinal spans and title/paragraph. Check: copy matches CP-007; list is `ol` with three `li`, no cards. [CP-007, VR-007, VR-010]
- [x] T-011 Style "How it works" in `after/styles.css`: section label and section head (measure cap, h2 32px then 44px), ruled list rows, 56px accent ordinals, 24px step titles, muted paragraphs, 900px row padding and gap. Check: rows separated by hairlines; no equal three-card row at 1440px. [VR-007, VR-010, A-001]

## Phase 3: P3

- [x] T-012 Build Pricing in `after/index.html`: label, h2, two plan cards with names, prices, terms, bullet lists, call-to-action buttons, flag on Family Table, sample-content note. Check: copy matches CP-008; The Box comes before Family Table. [CP-008, VR-008]
- [x] T-013 Build Questions in `after/index.html`: label, h2, four `details`/`summary` rows with answers. Check: four rows; each opens and closes by click, Enter and Space; marker reads "+" closed and "−" open. [CP-009, VR-009, IX-008, ST-008]
- [x] T-014 Build the footer in `after/index.html`: wordmark, tagline, four links, copyright. Check: links jump to the four sections and the top; copyright matches CP-010. [CP-010, VR-010, VR-011, IX-009, IX-010]
- [x] T-015 Style Pricing in `after/styles.css`: plan cards, featured plan (accent top rule, tinted surface), price 44px, accent em-dash list markers, call-to-action pinned bottom, full-width call-to-action below 640px, two columns at 900px+, 32px padding and gaps. Check: at 1440px the cards sit side by side and the featured call-to-action is the filled accent button; at 360px they stack with The Box first. [VR-008, A-001, A-002, A-003]
- [x] T-016 Style Questions and the footer in `after/styles.css`: question rows with hairlines, 24px question type, +/− marker, hover/focus/active colors, answer measure and spacing; footer band, top border, 900px grid, 44px link hit areas. Check: rows are full width; footer links wrap at 360px without overflow; the marker switches on open. [VR-009, VR-010, VR-011, IX-008, IX-010, ST-008, A-001, A-003]
- [x] T-017 Run the P3 phone pass at 360px and 1440px on `after/styles.css`: plan stacking, question wrap, footer wrap. Check: scrollWidth 360 at 360px and 1440 at 1440px; all 19 controls at least 44x44 at 360px; no centered text. [VR-004, VR-008, VR-009, VR-011, A-001, A-002, A-003, A-004]

## Coverage

Every requirement ID from `design.md` maps to at least one task. No uncovered IDs.

| Requirement | Tasks |
|-------------|-------|
| VR-001 | T-004, T-008, T-009 |
| VR-002 | T-001, T-002, T-008 |
| VR-003 | T-001, T-002, T-004, T-008 |
| VR-004 | T-002, T-008, T-009, T-017 |
| VR-005 | T-005, T-008 |
| VR-006 | T-006, T-008 |
| VR-007 | T-010, T-011 |
| VR-008 | T-012, T-015, T-017 |
| VR-009 | T-013, T-016, T-017 |
| VR-010 | T-010, T-011, T-014, T-016 |
| VR-011 | T-014, T-016, T-017 |
| CP-001 | T-003 |
| CP-002 | T-004 |
| CP-003 | T-004 |
| CP-004 | T-004 |
| CP-005 | T-005 |
| CP-006 | T-006 |
| CP-007 | T-010 |
| CP-008 | T-012 |
| CP-009 | T-013 |
| CP-010 | T-014 |
| IX-001 | T-007 |
| IX-002 | T-007 |
| IX-003 | T-007 |
| IX-004 | T-007 |
| IX-005 | T-007 |
| IX-006 | T-008 |
| IX-007 | T-002, T-009 |
| IX-008 | T-013, T-016 |
| IX-009 | T-003, T-004, T-014 |
| IX-010 | T-003, T-008, T-014, T-016 |
| ST-001 | T-006 |
| ST-002 | T-007 |
| ST-003 | T-007 |
| ST-004 | T-007 |
| ST-005 | T-007 |
| ST-006 | T-006, T-007 (loading is n/a: local add, no network; no fake loading UI) |
| ST-007 | T-006, T-008 |
| ST-008 | T-013, T-016 |
