# Tasks: Settle invoice desk

> Design folder: designs/001-invoice-desk | Inputs: design.md, direction.md, tokens.css, constitution v3.0.0 | Date: 2026-12-29
> Rules: build from `tokens.css` only. Work in order, phase by phase. Tick a task only after its check passes.
> All tasks are ticked: the build was verified in Chromium 161.0.8219.4 with `npm run verify` (see `measurements.json` and `review.md`).

## Phase 1: P1 (ledger, row actions, form; ships alone first)

- [x] T-001 Import `tokens.css`, six self-hosted font faces and the page shell: skip link, sticky pine top bar (brand mark, wordmark, studio line, Sync inbox, avatar), footer landmark (`index.html`, `styles.css`). Check: tokens and fonts load, 0 console errors, skip link moves focus to `#main`. [VR-001, VR-002, VR-008, CP-001, CP-012, IX-012]
- [x] T-002 Build the desk head (h1, computed running total, Sample data tag) and the ledger bar (four filters with live counts, search input) (`index.html`, `styles.css`, `app.js`). Check: copy matches CP-002/CP-003; filters and search are 44px high and filter the rows. [VR-001, VR-009, CP-002, CP-003, IX-005, IX-006]
- [x] T-003 Render the five sample invoices as ledger rows with rectangular status tags, supplier, meta, right-aligned amount and due date, and the computed total (`app.js`, `styles.css`). Check: 5 rows, total "4 to approve · £2,940.40 waiting", rows 62px high at 1440px. [VR-003, VR-005, CP-004, CP-005]
- [x] T-004 Row actions: Approve invoice (stamp thunk), Put on hold, Return to inbox, Reopen invoice, with live counts, total, status line and focus to the moved row's action (`app.js`, `styles.css`). Check: Approve turns INV-2038 into Approved with a visible stamp and total £2,528.40; Reopen restores £2,940.40; hold/return round-trip at £1,680.40. [VR-005, CP-005, CP-011, IX-001, IX-002, IX-003, IX-004, ST-008]
- [x] T-005 Designed empty states with the self-made tray illustration and action button for On hold, no-match search, Approved and To approve (`index.html`, `styles.css`, `app.js`). Check: On hold shows "No invoices on hold." + "Show all invoices"; search "zzz" shows "No invoices match “zzz”." + "Clear search"; both buttons work. [CP-010, VR-004, IX-007, ST-001, ST-002, ST-012]
- [x] T-006 Log an invoice: Supplier, Invoice number, Amount (£), Due date; inline errors, summary, duplicate check, "Saving…" disabled state, success line, form reset, error clearing on input (`index.html`, `styles.css`, `app.js`). Check: empty submit shows 4 errors and focus on Supplier; duplicate INV-2038 shows one error; LF-330 saves after 450ms and adds a £96.50 row. [CP-007, CP-008, IX-009, IX-011, ST-004, ST-005, ST-006, ST-007]
- [x] T-007 360px layout and 200% zoom: stacked rows, wrapped filters, stacked fields, one-column grid when the workspace is narrower than 1000px (container query) (`styles.css`). Check: no sideways scroll at 360/1440; zoom200 layout 720, 0 clipped, 0 off-screen. [VR-007, A-002, A-004]
- [x] T-008 Motion: 320ms row rise with 40ms stagger, 220ms stamp thunk, 140ms hover/press; reduced-motion rule turns all animation and transition off (`styles.css`). Check: 5 animated rows at load; 0 elements with motion under `prefers-reduced-motion: reduce`. [VR-006, A-007]
- [x] T-009 Accessibility pass: labels and accessible names, landmarks, one h1, 3px focus ring with 2px offset, contrast token pairs (`index.html`, `styles.css`). Check: contrast min 5.11:1, 0/69 failures; 0 unnamed controls; 0 tap failures of 24 (min 59x44). [VR-008, A-001, A-003, A-005, A-006]

## Phase 2: P2 (sync, intro panel, import, copy pass)

- [x] T-010 Sync inbox: disabled button with spinner and "Checking inbox…", disabled filters and search, 3 pulsing skeleton rows, `aria-busy`, 700ms local wait, check-time status line and focus back (`index.html`, `styles.css`, `app.js`). Check: ST-003 and ST-011 observed; status matches `Inbox checked at HH:MM — no new invoices. 5 in the desk.` [CP-001, CP-011, VR-006, IX-008, ST-003, ST-011, ST-013, ST-014]
- [x] T-011 Intro panel with the self-made 196x118 tray illustration (role img, title + desc), heading, body and credit (`index.html`, `styles.css`). Check: copy matches CP-006; illustration measured 196x118 at 1440px and in the first viewport. [CP-006, VR-004]
- [x] T-012 Import a supplier list: details panel, prefilled sample rows, "Import rows" parser, partial add of valid lines, list-level error banner above the ledger naming the bad line, focus to banner, success line (`index.html`, `styles.css`, `app.js`). Check: line 2 "twelve pounds" shows the banner and skips that line while LF-330 is added; NL-508 then imports for £240.00. [CP-009, CP-011, IX-010, ST-009, ST-010]
- [x] T-013 Footer line and credits: demo/sample-data/self-made-SVG line, plus "Sample data" tag in the desk head (`index.html`). Check: copy matches CP-012 and contrast passes (5.11:1). [CP-012, VR-009]
- [x] T-014 Copy pass over every string in HTML and JS: headings name one thing, buttons name the action, no lorem/filler/placeholder names/vague labels, totals computed and sample data labelled (`index.html`, `app.js`). Check: verifier copy signals 0 lorem, 0 placeholder names, 0 vague labels; all 18 control labels in `copySignals.controls` name actions. [CP-001, CP-002, CP-003, CP-004, CP-005, CP-006, CP-007, CP-008, CP-009, CP-010, CP-011, CP-012, B-005]

## Phase 3: P3 (harness, polish and evidence)

- [x] T-015 Write `interactions.mjs` (approve/reopen, hold/return, filters, search, sync loading, form errors/save, import banner/success, dead-control sweep, copy pass) and `package.json` (`interactions.mjs`, `package.json`). Check: every interaction key passes in `npm run verify`. [IX-001, IX-002, IX-003, IX-004, IX-005, IX-006, IX-007, IX-008, IX-009, IX-010, IX-011, IX-012, ST-001, ST-002, ST-003, ST-004, ST-005, ST-006, ST-007, ST-008, ST-009, ST-010, ST-011, ST-012]
- [x] T-016 Write the flow docs (design, direction with B-004 references and the 40-rule gate, tasks, checklist, analyze report, review) and audit tokens (`designs/001-invoice-desk/*.md`, `tokens.css`). Check: 106 tokens, 106 used, 0 unused, 0 undefined, 0 raw hex/rgb/hsl, 0 raw px/rem outside media queries; review PASS 0 findings. [VR-001, VR-002, VR-003, VR-004, VR-005, VR-006, VR-007, VR-008, VR-009, CP-001, CP-002, CP-003, CP-004, CP-005, CP-006, CP-007, CP-008, CP-009, CP-010, CP-011, CP-012]
- [x] T-017 Polish: hover and pressed feedback on rows and buttons, stamp angle and scale, skeleton stagger, focus ring color on the pine top bar (`styles.css`). Check: hover/active transitions 140ms; reduced motion still 0. [VR-006, VR-008]
- [x] T-018 Run the dead-control sweep and the final Chromium run; save screenshots and `measurements.json` as Teck (`designs/001-invoice-desk/review-360.png`, `review-1440.png`, `measurements.json`). Check: 19 sweeps, 0 dead; all measurements green; screenshots newer than the last code change. [S-21, S-24, VR-003, VR-007]

## Coverage

| Requirement | Tasks |
|-------------|-------|
| VR-001 | T-001, T-002 |
| VR-002 | T-001, T-003 |
| VR-003 | T-003 |
| VR-004 | T-005, T-011 |
| VR-005 | T-003, T-004 |
| VR-006 | T-008, T-010, T-017 |
| VR-007 | T-007 |
| VR-008 | T-001, T-009 |
| VR-009 | T-002, T-013 |
| CP-001 | T-001, T-010, T-014 |
| CP-002 | T-002, T-014 |
| CP-003 | T-002, T-014 |
| CP-004 | T-003, T-014 |
| CP-005 | T-003, T-004, T-014 |
| CP-006 | T-011, T-014 |
| CP-007 | T-006, T-014 |
| CP-008 | T-006, T-014 |
| CP-009 | T-012, T-014 |
| CP-010 | T-005, T-014 |
| CP-011 | T-004, T-010, T-012, T-014 |
| CP-012 | T-001, T-013, T-014 |
| IX-001 | T-004 |
| IX-002 | T-004 |
| IX-003 | T-004 |
| IX-004 | T-004 |
| IX-005 | T-002 |
| IX-006 | T-002 |
| IX-007 | T-005 |
| IX-008 | T-010 |
| IX-009 | T-006 |
| IX-010 | T-012 |
| IX-011 | T-006 |
| IX-012 | T-001 |
| ST-001 | T-005 |
| ST-002 | T-005 |
| ST-003 | T-010 |
| ST-004 | T-006 |
| ST-005 | T-006 |
| ST-006 | T-006 |
| ST-007 | T-006 |
| ST-008 | T-004 |
| ST-009 | T-012 |
| ST-010 | T-012 |
| ST-011 | T-010 |
| ST-012 | T-005 |
| ST-013 | T-010 (documented n/a) |
| ST-014 | T-010 (documented n/a) |
