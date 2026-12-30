# Tasks: Updraft launch queue

> Design folder: designs/001-launch-queue | Inputs: design.md, direction.md, tokens.css, constitution v3.0.0 | Date: 2026-12-29
> Rules: build from `tokens.css` only. Work in order, phase by phase. Tick a task only after its check passes.

## Phase 1: P1 (window chrome, working queue, strips, empty states, form)

- [x] T-001 Write the 115-token `tokens.css`, the five self-hosted font faces and the window shell: desk with 28px dot pattern, 1180px window, 48px title bar, 44px menu bar, toolbar, workspace, footer status bar; self-made glider mark (`designs/001-launch-queue/tokens.css`, `styles.css`, `index.html`). Check: tokens load, fonts resolve to Barlow Condensed / IBM Plex Sans / JetBrains Mono, console errors 0, landmarks header/main/footer present. [VR-001, VR-011, CP-001, CP-002]
- [x] T-002 Build the three working window controls and desk states: Minimize window, Maximize window, Close window, Restore window, Reopen Updraft, navy desk notes, focus move and return, maximize class and label toggle (`index.html`, `styles.css`, `app.js`). Check: minimize/restore, maximize/unmaximize and close/reopen all change the screen and return focus; labels follow the action. [VR-010, CP-008, IX-001, IX-002, IX-003, ST-013, ST-014, ST-015]
- [x] T-003 Build the menu bar and dropdowns: File, Edit, View, Help buttons; eleven menu items; one menu open at a time; Esc, outside click, ArrowDown/Up; aria-expanded, aria-checked, aria-disabled (`index.html`, `styles.css`, `app.js`). Check: every item is reachable by mouse and keyboard; Esc closes and returns focus; Undo is aria-disabled before any move. [CP-001, IX-004, IX-005, IX-006, IX-007, IX-008, IX-009, ST-012, ST-016]
- [x] T-004 Build the toolbar: search field, five view buttons, Log a flight, Sync tower log with 720ms skeleton loading and spinner, Reset demo; live filtering, counts, no-match empty and status messages (`index.html`, `styles.css`, `app.js`). Check: search "mia" leaves ST-014; "zzz" shows the board empty; Sync shows 12 skeletons and aria-busy then restores; view buttons are aria-pressed. [CP-002, VR-006, IX-010, IX-011, IX-012, IX-013, IX-014, ST-003, ST-004, ST-005, ST-010, ST-011]
- [x] T-005 Build the workspace head: h1 "Today's launch queue" (24px at 360, 30px at 640+), computed sub "Saturday 29 Dec · N strips on the board", "Sample data" tag (`index.html`, `styles.css`, `app.js`). Check: count follows moves, filings and new flights; h1 is Barlow Condensed and left-aligned; tag stays visible. [CP-003, CP-007, VR-005]
- [x] T-006 Build the Log a launch form: five labelled fields, Winch/Aero tow select, 10:45 time default, validation (empty, short registration, duplicate, empty time), summary alert, inline errors, aria-invalid, "Adding…" disabled 420ms, ST-016 added to Waiting with stamp, form reset and focus to Pilot name (`index.html`, `styles.css`, `app.js`). Check: empty submit shows four field errors and focuses Pilot name; valid submit adds G-NEW · ASK 21 and clears the form; duplicate G-NEW shows the registration error. [CP-004, VR-005, VR-011, IX-018, IX-019, ST-006, ST-007, ST-008, ST-009]
- [x] T-007 Build the four-bay board and paper strips: auto-fit grid min 228px, bay heading + count + colour rail, strip cards with bay colour, dotted top edge, meta line, callsign, pilot line, one navy action (`index.html`, `styles.css`, `app.js`). Check: 4 bays side by side at 1440, 2x2 at 720 layout, stacked at 360; strip background matches bay (white/butter/sky/mint). [CP-005, VR-002, VR-003, VR-005, VR-011]
- [x] T-008 Wire strip actions and undo: Move to grid, Launch, Land, File strip; re-render with entering animation; counts, sub, strip count, filed counter, focus to new action or Landed heading; filtered view follows the strip; Undo restores snapshot (`app.js`). Check: ST-014 moves Grid (butter) → Airborne (sky) → Landed (mint) → filed (4 strips, filed 1) → Undo returns it to Landed with focus on File strip; logged ST-016 can be undone. [CP-005, CP-007, IX-015, IX-021, IX-022, ST-012]
- [x] T-009 Build the empty states: Airborne glider illustration (168x105, role img, title+desc, credited), Waiting/Grid/Landed panels, per-bay search panel, board search panel with strip-and-magnifier art and Clear search; bay buttons that set the view or focus the form (`index.html`, `styles.css`, `app.js`). Check: Airborne shows "No gliders airborne." on load; filing both landed strips shows "No flights landed yet."; search "zzz" shows "No flights match “zzz”."; every empty button changes the screen. [CP-006, VR-004, IX-016, IX-017, ST-001, ST-002, ST-003, ST-004, ST-005]
- [x] T-010 Apply interaction states and motion: hover/active colour shifts 140ms, 3px focus ring on light and butter ring on desk, disabled chrome fill, window rise 320ms, strip slide/stamp 220ms, dialog rise 220ms, reduced-motion kill switch (`styles.css`). Check: reduced motion leaves 0 elements with motion; every control shows a focus ring; disabled Sync and submit use chrome fill with muted ink. [VR-006, VR-007, VR-011]
- [x] T-011 Build the 360px narrow-window layout: short title, two-column form, wrapped toolbar, stacked bays, wrapped status bar; no sideways scroll; 200% zoom wraps bays to 2x2 with no clipped or off-screen text (`styles.css`). Check: scrollWidth 360 vs 360; zoom200 pass at 1440 (layout 720, clipped 0, off-screen 0); first strip action "Move to grid" at y=784 inside 360x800. [VR-011, CP-003, CP-005, CP-006]
- [x] T-012 Implement keyboard access and skip link: skip link to #main, menu ArrowDown/Up and Esc, dialog Esc and focus return, 0 unnamed controls, heading order h1 > h2 > h3 (`index.html`, `styles.css`, `app.js`). Check: skip link moves focus to #main; Esc closes menus and the dialog; one h1; landmarks header 1 / main 1 / footer 1. [CP-010, IX-004, IX-009, IX-020]

## Phase 2: P2 (About dialog, status bar polish, desk-note copy)

- [x] T-013 Build the About dialog: native `<dialog>`, glider art reuse (208px), version/meta line, two paragraphs, self-made SVG credit, Close about window, backdrop click and Esc close (`index.html`, `styles.css`, `app.js`). Check: Help > About opens it with focus on Close about window; Esc and the button close it and focus returns to Help; no console errors. [CP-009, VR-009, IX-009, ST-016]
- [x] T-014 Finish the status bar: demo/sample line, live message region, "Filed today" counter, 11px mono, wrapping at 360, all CP-007 messages (`index.html`, `styles.css`, `app.js`). Check: every action sets its exact message; filed counter tracks filings and undo; status bar wraps at 360 with no overflow. [CP-007, VR-008, ST-011]
- [x] T-015 Style the minimized and closed desk notes: navy bar max 1180px, butter button, light copy, wrap at 360 (`styles.css`, `index.html`). Check: minimized and closed states show the exact CP-008 copy and button labels; focus lands on the button; no contrast failures. [CP-008, VR-010, ST-013, ST-015]

## Phase 3: P3 (harness, polish and evidence)

- [x] T-016 Write `interactions.mjs` and `package.json`: window controls, menus and dialog, strip flow with undo, form errors/busy/success/duplicate, sync loading, filters and search, empty states, undo disabled, 23-control sweep, 10 enabled menu-item sweep, copy labels, state summary (`interactions.mjs`, `package.json`). Check: every interaction key passes in `npm run verify`; 0 dead controls of 33 checked; Undo recorded as intentionally disabled. [IX-001, IX-002, IX-003, IX-004, IX-005, IX-006, IX-007, IX-008, IX-009, IX-010, IX-011, IX-012, IX-013, IX-014, IX-015, IX-016, IX-017, IX-018, IX-019, IX-020, IX-021, IX-022, ST-001, ST-002, ST-003, ST-004, ST-005, ST-006, ST-007, ST-008, ST-009, ST-010, ST-011, ST-012, ST-016]
- [x] T-017 Record the n/a states and finish the copy pass: board list error n/a (in-memory, no request), first-load list loading n/a (sample board renders immediately), every label names its action, no lorem/filler/placeholder names, counts computed, "Sample data" tag, self-made SVG credit in About and README (`design.md`, `direction.md`, `review.md`, `index.html`, `app.js`). Check: verifier copySignals lorem 0 / placeholderNames 0 / vagueControls 0; all controls match their real results. [ST-017, ST-018, CP-001, CP-002, CP-003, CP-004, CP-005, CP-006, CP-007, CP-008, CP-009, CP-010]
- [x] T-018 Audit tokens and polish: 115 tokens all used, 0 undefined, 0 raw hex/rgb/hsl in `styles.css`, `index.html`, `app.js`, 0 raw px outside media queries (only 0, 100%, auto, media breakpoints and token values); check hover, pressed, focus and empty-panel spacing at 360 and 1440 (`tokens.css`, `styles.css`). Check: audit script reports 115 used, 0 unused, 0 undefined, 0 raw colours, 0 raw px; screenshots viewed at both widths. [VR-001, VR-002, VR-003, VR-004, VR-005, VR-006, VR-007, VR-008, VR-009, VR-010, VR-011]
- [x] T-019 Run the dead-control sweep and the final Chromium run; save screenshots and `measurements.json` as Teck (`designs/001-launch-queue/review-360.png`, `review-1440.png`, `measurements.json`). Check: 33 controls checked, 0 dead; all measurements green; screenshots newer than the last code change; reduced motion pass. [S-21, S-24, VR-003, VR-007]
- [x] T-020 Write the flow docs (design, direction with B-004 references and the 40-rule gate, tasks, checklist, analyze report, review, README) and cross-check numbers against `measurements.json` (`designs/001-launch-queue/*.md`, `README.md`). Check: 40/40 gate rows Pass, review PASS with 0 findings, every measured number matches `measurements.json`. [VR-001, CP-001, CP-007, IX-015, ST-008]

## Coverage

| VR-001 | T-001, T-018, T-020 |
| VR-002 | T-007, T-018 |
| VR-003 | T-007, T-018, T-019 |
| VR-004 | T-009, T-018 |
| VR-005 | T-005, T-006, T-007, T-018 |
| VR-006 | T-004, T-010, T-018 |
| VR-007 | T-010, T-018, T-019 |
| VR-008 | T-014, T-018 |
| VR-009 | T-013, T-018 |
| VR-010 | T-002, T-015, T-018 |
| VR-011 | T-001, T-006, T-007, T-010, T-011, T-018 |
| CP-001 | T-001, T-003, T-017, T-020 |
| CP-002 | T-001, T-004, T-017 |
| CP-003 | T-005, T-011, T-017 |
| CP-004 | T-006, T-017 |
| CP-005 | T-007, T-008, T-011, T-017 |
| CP-006 | T-009, T-011, T-017 |
| CP-007 | T-005, T-008, T-014, T-017, T-020 |
| CP-008 | T-002, T-015, T-017 |
| CP-009 | T-013, T-017 |
| CP-010 | T-012, T-017 |
| IX-001 | T-002, T-016 |
| IX-002 | T-002, T-016 |
| IX-003 | T-002, T-016 |
| IX-004 | T-003, T-012, T-016 |
| IX-005 | T-003, T-016 |
| IX-006 | T-003, T-016 |
| IX-007 | T-003, T-016 |
| IX-008 | T-003, T-016 |
| IX-009 | T-003, T-012, T-013, T-016 |
| IX-010 | T-004, T-016 |
| IX-011 | T-004, T-016 |
| IX-012 | T-004, T-016 |
| IX-013 | T-004, T-016 |
| IX-014 | T-004, T-016 |
| IX-015 | T-008, T-016, T-020 |
| IX-016 | T-009, T-016 |
| IX-017 | T-009, T-016 |
| IX-018 | T-006, T-016 |
| IX-019 | T-006, T-016 |
| IX-020 | T-012, T-016 |
| IX-021 | T-008, T-016 |
| IX-022 | T-008, T-016 |
| ST-001 | T-009, T-016 |
| ST-002 | T-009, T-016 |
| ST-003 | T-004, T-009, T-016 |
| ST-004 | T-004, T-009, T-016 |
| ST-005 | T-004, T-009, T-016 |
| ST-006 | T-006, T-016 |
| ST-007 | T-006, T-016 |
| ST-008 | T-006, T-016, T-020 |
| ST-009 | T-006, T-016 |
| ST-010 | T-004, T-016 |
| ST-011 | T-004, T-014, T-016 |
| ST-012 | T-003, T-008, T-016 |
| ST-013 | T-002, T-015 |
| ST-014 | T-002 |
| ST-015 | T-002, T-015 |
| ST-016 | T-003, T-013, T-016 |
| ST-017 | T-017 |
| ST-018 | T-017 |
