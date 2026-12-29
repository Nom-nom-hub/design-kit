# Tasks: Potluck landing page

> Design folder: designs/001-potluck-landing | Inputs: design.md, direction.md, tokens.css, constitution v2.0.0 | Date: 2026-12-29 | Round 2 rewrite
> Rules: build from `tokens.css` only. Work in order, phase by phase. Tick a task only after its check passes.
> App files: `after/index.html`, `after/styles.css`, `after/app.js`. Fonts: Anton 400, Space Grotesk 400/600, Caveat 700, IBM Plex Mono 500 (self-hosted in `after/fonts/`, see `FONTS.md`).

## Phase 1: P1 (hero scan/type demo, cook mode, the box; ships alone)

- [x] T-001 Page shell and base layer: doctype, meta, tokens link, styles link, deferred app.js; five `@font-face` rules; reset, body type, `.wrap`, cobalt/yellow/ink bands, focus-visible with inverse focus on dark bands, reduced-motion rule. Check: 0 console errors; token audit clean. [VR-002, VR-003, VR-004, IX-009, A-005, A-006, A-007]
- [x] T-002 Header: spoon mark + wordmark, three nav links, yellow small action "Start a box". Check: copy matches CP-001; every control at least 44px tall at 360px. [CP-001, IX-010, IX-011]
- [x] T-003 Hero copy: mono kicker, Anton h1, lede, primary action, text link, fineprint. Check: copy matches CP-002 and CP-003; one h1. [CP-002, CP-003, VR-001, VR-003, VR-004, VR-011, IX-010]
- [x] T-004 Scanned card in `figure#try`: tape strip, tab row, Caveat title, "Grandma Rose · serves 6", five rows with the dashed red box on "1 tbsp", note with red left rule. Check: copy matches CP-004. [CP-004, VR-005, VR-010]
- [x] T-005 Typed card and fix chip: status "1 word to check", Anton title, meta, five rows with `#typed-amount` "1 tbs", `#fix-chip` with "Scan read" tag, hint. Check: copy matches CP-005; chip is a real `<button type="button" aria-pressed="false">`. [CP-005, VR-006, ST-009]
- [x] T-006 Hero and card stage styles: cobalt band, two columns 0.88fr/1.12fr at 900px+; scan card white with ink outline, cobalt shadow, tape, red rules, stain ring, Caveat type; typed card white with yellow shadow, rotated 1.1°, overlapping 16px and offset 64px lower at 900px+; stacked and unrotated at 360px. Check: at 1440 the scan lines are fully readable and the overlap only clips the card edge; scrollWidth 360 at 360px. [VR-001, VR-005, VR-006, VR-010, A-002]
- [x] T-007 Fix-a-word logic: toggle `aria-pressed`, swap "1 tbs" ↔ "1 tbsp", status, chip text, `.is-fixed`; scan card untouched. Check: Chromium click turns "1 tbs" into "1 tbsp" and back. [IX-001, ST-009]
- [x] T-008 Cook mode markup and styles: yellow band, kicker, h2, lede, `#cook-progress`, phone frame with cobalt bar, white screen, title, sub, track/fill, four `.cook-step` buttons with number discs and "Done" marks, hint. Check: copy matches CP-006; four real buttons; text wraps inside the phone at 360px. [CP-006, VR-007, VR-010, VR-011, ST-008]
- [x] T-009 Cook-mode logic: step click toggles `aria-pressed`; progress text and bar width recompute. Check: two taps move progress to "2 of 4 steps done" and bar to 50%. [IX-002, ST-008]
- [x] T-010 Box intro and self-made illustration: cobalt kicker, h2, lede, inline SVG recipe box with three index cards and a yellow spoon (`role="img"`, `<title>`, `<desc>`), caption "Illustration: self-made SVG for this demo." Check: copy matches CP-007; no gradients; visible credit. [CP-007, VR-008, VR-011]
- [x] T-011 Box form and logic: label, `#recipe-link`, `#recipe-submit`, `#recipe-error`, `#box-empty`, `#box-list`, `#recipe-success`; validation for empty and short non-links, add card (plain text or "Link from host"), clear error on input, disable at 3 cards, focus back in field. Check: empty, two errors, success and disabled reached; copy matches ST-001 to ST-007. [CP-007, IX-003, IX-004, IX-005, IX-006, IX-007, ST-001, ST-002, ST-003, ST-004, ST-005, ST-006, ST-007]
- [x] T-012 Box band and panel styles: paper band, two columns 0.9fr/1.1fr at 900px+, white panel with cobalt shadow, form row stacking below 640px and one row at 640px+, dashed empty state, saved rows with red top rule and ink shadow, error/success lines, `overflow-wrap: anywhere` on saved titles. Check: all box states readable at 360px; no sideways scroll. [VR-008, ST-001, ST-002, ST-003, ST-004, ST-005, ST-007, A-001, A-002, A-003, A-004]

## Phase 2: P2 (price and footer)

- [x] T-013 Price band: ink band, yellow kicker, one Anton h2 sentence, facts line, large yellow button, sample-content note; one column on phone, 1.2fr/0.8fr at 900px+; no plan cards. Check: copy matches CP-008; one price sentence and one button. [CP-008, VR-009, VR-011, IX-010]
- [x] T-014 Footer: deep-cobalt band with 2px ink top rule, wordmark, tagline, four links, copyright. Check: copy matches CP-009; links jump to the four sections and the top; 44px hit areas. [CP-009, VR-011, IX-010, IX-011]

## Phase 3: motion, verification, honesty record

- [x] T-015 Motion and feedback: entrance keyframes (`card-up`, `card-in-left`, `card-in-right`, `phone-up`, 420ms, 80ms stagger on the typed card), `stamp` 240ms on fixed word and done mark, 140ms hover/press transitions; reduced-motion override removes transitions, animations and hover transforms. Check: 3 animated elements and 3 keyframes at 1440 with `no-preference`; 0 elements with motion under `reducedMotion: "reduce"`. [VR-010, A-007, IX-008]
- [x] T-016 Extend `verify.mjs`: S-13 cream+rust HSL classification, S-14 serif hero and first-viewport anchor count, visual mix, S-17 numbered 3-step proof, S-18 two price cards, product demo checks (`#fix-chip`, cook steps) and a reduced-motion context; wait for entrance animations and pass `animations: "disabled"` to screenshots. Check: `verify:after` prints fix=yes, cook=yes, reduced motion pass; the old v0.1 build trips S-13, S-14, S-15, S-16, S-17, S-18 and B-001 to B-003 (recorded in CHANGELOG.md). [VR-010, IX-001, IX-002, ST-008, ST-009, A-007]
- [x] T-017 Phone and zoom pass: 360px and 1440px overflow, tap heights, contrast, 200% zoom at 1440, console errors, state walk, product demo walk. Check: scrollWidth equals viewport at both widths; 0 of 19 tap targets under 44×44; 0 contrast failures of 73 nodes + 1 placeholder; zoom pass with 0 clipped and 0 off-screen. [A-001, A-002, A-003, A-004, A-006]
- [x] T-018 Update workflow: copy the new fonts from node_modules, drop the old Fraunces/Public Sans files, run verify:before and verify:after, commit fonts, screenshots and measurements as Teck. Check: workflow run on the branch is green. [VR-002, VR-003, A-007]

## Coverage

Every requirement ID from `design.md` (40: 11 VR, 9 CP, 11 IX, 9 ST) maps to at least one task. No uncovered IDs.

| Requirement | Tasks |
|-------------|-------|
| VR-001 | T-003, T-006 |
| VR-002 | T-001, T-006, T-018 |
| VR-003 | T-001, T-003, T-018 |
| VR-004 | T-001, T-003 |
| VR-005 | T-004, T-006 |
| VR-006 | T-005, T-006 |
| VR-007 | T-008 |
| VR-008 | T-010, T-012 |
| VR-009 | T-013 |
| VR-010 | T-004, T-006, T-008, T-015, T-016 |
| VR-011 | T-003, T-008, T-010, T-013, T-014 |
| CP-001 | T-002 |
| CP-002 | T-003 |
| CP-003 | T-003 |
| CP-004 | T-004 |
| CP-005 | T-005 |
| CP-006 | T-008 |
| CP-007 | T-010, T-011 |
| CP-008 | T-013 |
| CP-009 | T-014 |
| IX-001 | T-007, T-016 |
| IX-002 | T-009, T-016 |
| IX-003 | T-011 |
| IX-004 | T-011 |
| IX-005 | T-011 |
| IX-006 | T-011 |
| IX-007 | T-011 |
| IX-008 | T-015 |
| IX-009 | T-001 |
| IX-010 | T-002, T-003, T-013, T-014 |
| IX-011 | T-002, T-014 |
| ST-001 | T-011, T-012 |
| ST-002 | T-011, T-012 |
| ST-003 | T-011, T-012 |
| ST-004 | T-011, T-012 |
| ST-005 | T-011, T-012 |
| ST-006 | T-011 |
| ST-007 | T-011, T-012 |
| ST-008 | T-008, T-009, T-016 |
| ST-009 | T-005, T-007, T-016 |
