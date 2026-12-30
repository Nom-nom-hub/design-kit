# Tasks: Examples Gallery proof sheet

> Design folder: designs/001-examples-gallery | Inputs: design.md, direction.md, tokens.css, constitution | Date: 2026-12-30
> Rules: build from `tokens.css` only. Work in order, phase by phase. Tick a task only after its check passes.

## Phase 1: P1 (hero, plates, filters and demo links; ships alone first)

- [x] T-001 Copy `examples/verify-app.mjs` to `examples/gallery/verify.mjs`; create `package.json` and `designs/001-examples-gallery/tokens.css`; create the `index.html` shell and import tokens. Check: tokens load, 96 tokens defined, no console errors. [VR-001, CP-001]
- [x] T-002 Install `@fontsource/syne`, `@fontsource/instrument-sans`, `@fontsource/space-mono` and Playwright 1.66.1; copy the seven woff2 files into `fonts/`; declare `@font-face` rules in `styles.css`. Check: loaded faces are Syne 700/800, Instrument Sans 400/500/600, Space Mono 400/700; Inter not loaded. [VR-002]
- [x] T-003 Write `previews.mjs`; capture fresh Chromium viewport screenshots of the four reviewed builds into `previews/`: Paper Spoon, Settle and Updraft at 1440×900, Wren at 390×844. Check: files exist at exact pixel sizes and were viewed. [VR-003, ST-006, CP-013]
- [x] T-004 Build masthead (brand, crosshair mark, three nav links, skip link), hero (kicker, h1, lede) and docket (84px registration SVG, four fact rows, hairline list). Check: header/nav/main landmarks, 1 h1, docket text matches CP-003 and CP-004. [VR-001, VR-005, CP-002, CP-003, CP-004]
- [x] T-005 Build plate 01 Paper Spoon: meta row, white mat + 1440×900 preview + figcaption, name, plain line, five-swatch color bar, three check rows, ink CTA. Check: 5.71:1, 0 of 73, 57×44 values match measurements. [VR-004, VR-009, CP-006, CP-007, CP-008, CP-009]
- [x] T-006 Build plate 02 Settle with the same structure and its own color bar and check rows (5.11:1, 0 of 69, 59×44). Check: href `../settle/`. [VR-004, VR-008, CP-006, CP-007, CP-008, IX-001]
- [x] T-007 Build plate 03 Updraft with the same structure and its color bar and check rows (5.55:1, 0 fail at 360 and 1440, 0 of 29, 44×44). Check: href `../updraft/`. [VR-004, CP-006, CP-007, CP-008, IX-001]
- [x] T-008 Build plate 04 Wren as the portrait plate: 414px figure with the 390×844 preview at native size and the caption beside it; check rows 5.71:1, 0 of 27, 111×44. Check: href `../wren/`. [VR-003, VR-004, CP-006, CP-007, CP-008, IX-001]
- [x] T-009 Build the filter bar ("Filter by type", five "Show …" buttons with counts, status line) and `app.js`: toggle `hidden` by `data-type`, set `aria-pressed`, write the status line. Check: All shows 4; each type shows 1; reset shows 4; Enter works on a focused filter. [CP-005, IX-002, ST-001, ST-002, ST-003, ST-004, ST-005]
- [x] T-010 Wire all 13 links: four `[data-demo]` CTAs with exact relative hrefs, three `../../before/` links, two repo links (`target="_blank"`, `rel="noopener noreferrer"`, aria-label with "opens in a new tab"), two `#examples`, brand `#top`, skip `#main`. Check: zero placeholder links, zero missing anchors, zero leading slashes, zero github.io hrefs. [IX-001, IX-003, IX-004, IX-005, CP-010, CP-014, ST-007]
- [x] T-011 Style every state and responsive rule: filter pressed/hover, CTA hover + arrow shift, focus-visible 3px rings (magenta on paper, yellow on ink), link hovers, 1000px and 640px breakpoints, 360 single column, 200% zoom, reduced motion turning all transitions and animations off. Check: contrast, taps, overflow, zoom, reduced-motion measurements pass. [VR-007, VR-008, A-001, A-002, A-003, A-004, A-005, A-006, A-007, IX-006]

## Phase 2: P2 (before band, footer, phone polish)

- [x] T-012 Build the before band: on-ink kicker with yellow square, Syne 800 headline (max 22ch), paragraph, on-ink button "Open the before page", bordered FAIL verdict box with the four real before-review lines. Check: contrast on ink, href `../../before/`. [VR-006, CP-011, IX-005]
- [x] T-013 Build the footer: brand, version line, three underlined links, hairline colophon stating the page is self-contained. Check: 44px targets, contrast, landmarks footer = 1. [CP-012, VR-002, A-003]
- [x] T-014 Finish phone behavior: hide docket at ≤640px (facts repeat in plate meta, lede, footer), single-line nav links with 8px padding, tighten hero and bar padding, 8px mat, 96px check label column; add `@container (max-width: 860px)` collapse for the Wren portrait plate. Check: 360 scrollWidth 360, 18/18 tap targets pass, 200% zoom pass. [VR-007, VR-005, A-002, A-003, A-004]
- [x] T-015 Check raw-color and token hygiene: all 96 tokens used, none undefined, zero raw hex/rgb/hsl in `styles.css`, `index.html`, `app.js`. Check: audit script prints 96/96 and 0 raw values. [VR-001, VR-002, VR-009]

## Phase 3: Verification, flow docs and delivery

- [x] T-016 Write `interactions.mjs`: link audit (allowed hrefs, exact demo hrefs, three before links, two repo links, no placeholders, no missing anchors, no github.io), image audit (src, natural size, alt length), resource audit (7 local refs, no external refs or CSS URLs), copy strings (h1, filter labels, names, tags, sizes, 12 check values, bar labels, before verdict), filter states + reset, keyboard Enter, reduced-motion filter. Check: all seven interaction groups pass. [VR-004, CP-005, CP-008, CP-013, IX-001..IX-006, ST-001..ST-007]
- [x] T-017 Run `node previews.mjs` then `npm run verify`; confirm 0 failures and all interaction groups pass; confirm the 12 quoted example numbers by re-running the four examples' verifier into temporary outputs. Check: measurements.json, review-360.png (360×5886) and review-1440.png (1440×5952) written. [all VR, CP, IX, ST, A-001..A-008]
- [x] T-018 Ratify `examples/gallery/.designkit/memory/constitution.md` v3.0.0; write `design.md`, `direction.md`, `tasks.md`, `checklist.md`, `analyze-report.md`, `review.md` and `examples/gallery/README.md` from the measured values. Check: 40-row gate all Pass; 25 of 25 checklist answers Yes; analyze report 0 findings; review PASS 0/0/0/0. [B-001..B-005]
- [x] T-019 Update root `README.md` (examples table, gallery section, counts to five, status), `CHANGELOG.md` (Round 5 section) and `.github/workflows/demo-verify.yml` (gallery install, font copy, previews + verify, lock skip). Check: unit tests pass; workflow YAML valid. [docs]
- [x] T-020 Commit as Teck with no co-author line; open one PR; wait for the demo verification check to pass; merge only when green; confirm `gh-pages` SHA unchanged and only `main` + `gh-pages` remain. Check: PR merged, CI run success. [delivery]

## Coverage table

| ID | Task(s) | Covered |
|----|---------|---------|
| VR-001 | T-001, T-004, T-015 | Yes |
| VR-002 | T-002, T-013, T-015 | Yes |
| VR-003 | T-003, T-008 | Yes |
| VR-004 | T-005, T-006, T-007, T-008, T-016 | Yes |
| VR-005 | T-004, T-014 | Yes |
| VR-006 | T-012 | Yes |
| VR-007 | T-011, T-014 | Yes |
| VR-008 | T-006, T-011 | Yes |
| VR-009 | T-005, T-015 | Yes |
| CP-001 | T-001 | Yes |
| CP-002 | T-004 | Yes |
| CP-003 | T-004 | Yes |
| CP-004 | T-004 | Yes |
| CP-005 | T-009, T-016 | Yes |
| CP-006 | T-005, T-006, T-007, T-008 | Yes |
| CP-007 | T-005, T-006, T-007, T-008 | Yes |
| CP-008 | T-005, T-006, T-007, T-008, T-016, T-017 | Yes |
| CP-009 | T-005 | Yes |
| CP-010 | T-010 | Yes |
| CP-011 | T-012 | Yes |
| CP-012 | T-013 | Yes |
| CP-013 | T-003, T-016 | Yes |
| CP-014 | T-010 | Yes |
| IX-001 | T-006, T-007, T-008, T-010, T-016 | Yes |
| IX-002 | T-009, T-016 | Yes |
| IX-003 | T-010 | Yes |
| IX-004 | T-010 | Yes |
| IX-005 | T-010, T-012 | Yes |
| IX-006 | T-011, T-016 | Yes |
| ST-001 | T-009, T-016 | Yes |
| ST-002 | T-009, T-016 | Yes |
| ST-003 | T-009, T-016 | Yes |
| ST-004 | T-009, T-016 | Yes |
| ST-005 | T-009, T-016 | Yes |
| ST-006 | T-003, T-016 | Yes |
| ST-007 | T-010, T-016 | Yes |
