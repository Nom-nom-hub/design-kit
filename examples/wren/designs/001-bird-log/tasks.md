# Tasks: Wren bird log

> Design folder: designs/001-bird-log | Inputs: design.md, direction.md, tokens.css, constitution | Date: 2026-12-29 | Round 3
> Rules: build from `tokens.css` only. Work in order, phase by phase. Tick a task only after its check passes.

## Phase 1: P1 (the first screen, the working task and the life list; ships alone first)

- [x] T-001 Write the 104 tokens and the app frame: `index.html`, `styles.css`, `designs/001-bird-log/tokens.css`. Header (wren mark, "Wren", "Saturday 29 December", "Sample field notes" tag), scrollable main, footer credit line and 3-tab bottom bar; full-bleed at 360px and 390px framed column on the mist stage at 1440px. Check: 104 tokens, 104 used, 0 undefined; landmarks header/main/footer/nav = 1/1/1/1; no console errors; 0 sideways scroll at 360 and 1440. [VR-001, VR-002, VR-003, VR-006, VR-009, VR-010, CP-001, CP-015, IX-006, IX-012, S-19, S-23]
- [x] T-002 Build the Today head, the three field cards and "Add one more": `index.html`, `styles.css`, `app.js`. Computed count line, stamp / species / meta / count tag layout, 44px ghost button, pop + toast + count line update, focus stays on the button. Check: count line "3 sightings · 6 birds logged today"; Wren "Add one more" at y=457 in 360×800; click gives ×3, "3 sightings · 7 birds logged today" and "Wren ×3 at Garden feeders.". [CP-002, CP-004, CP-005, VR-004, VR-007, VR-011, IX-005, ST-001, ST-002, ST-003, ST-014]
- [x] T-003 Build the log form: open and cancel, count stepper, species validation, busy state, save new, merge into the same species and place, focus the saved card: `index.html`, `styles.css`, `app.js`. Check: `interactions.logForm` and `interactions.logMerge` pass; minus disabled at 1; "Saving…" disables Save and Cancel for 500ms; "Saved Pied wagtail ×3 at Mill pond." and "Saved Wren ×2 more at Garden feeders.". [CP-006, CP-007, IX-001, IX-002, IX-003, IX-004, IX-011, ST-004, ST-005, ST-006, S-24]
- [x] T-004 Build the Life list tab: first-open loading, six species rows, live filter counts, designed Rare empty state and reset: `index.html`, `styles.css`, `app.js`. Check: `interactions.lifeList` and `interactions.lifeFilters` pass; 3 skeletons and aria-busy for 650ms; Rare shows "No rare birds on your list yet." and rows 0; "Show all species" restores 6 rows and focuses All. [CP-008, CP-009, CP-010, CP-011, IX-006, IX-007, IX-008, IX-009, ST-007, ST-008, ST-009]
- [x] T-005 Add keyboard and focus behavior: 3px teal focus outline (inset on tabs and stepper), skip link to `#main`, focus the tab h1 after a switch, reduced-motion kill switch: `index.html`, `styles.css`, `app.js`. Check: skip link moves focus; 0 unnamed controls; reduced motion 0 elements with motion. [VR-008, VR-012, IX-012, A-005, A-007]

## Phase 2: P2

- [x] T-006 Add the field memo with the self-made wren illustration: `index.html`, `styles.css`. Check: 104×76 role img illustration with aria-label, 5.71:1 "Field memo" label, note wraps to two lines at 360px. [CP-003, VR-005, S-10]
- [x] T-007 Build the Places tab: self-made sketch map with three pins, three place cards with computed totals, "Log from here" preset and toast, sample note: `index.html`, `styles.css`, `app.js`. Check: "3 places · 12 birds logged"; rows "Garden · 3 sightings" ×9, "Water · 2 sightings" ×2, "Wood · 1 sighting" ×1; Log from here (Mill pond) opens Today with Place=pond and "Logging at Mill pond."; `interactions.places` passes. [CP-012, CP-013, CP-014, IX-010, ST-010, ST-011, ST-012, ST-013, S-05]
- [x] T-008 Finish the art and state surfaces: feather-and-binoculars empty art, leaf/wave/tree habitat stamps, tab icons, skeleton shimmer (only while loading), toast styling: `index.html`, `styles.css`, `app.js`. Check: empty art 150px wide in the Rare state; 3 skeletons visible mid-load; `visualMix.illustrations` 1 at 104×76 and 3 animated rows on load; reduced motion still 0. [VR-005, VR-007, ST-008, ST-014, S-12, S-16]

## Phase 3: P3 (harness, docs and evidence)

- [x] T-009 Write `interactions.mjs` (first-viewport control, increment, tabs, life list loading and filters, log form and merge, places, contrast per tab, 21-control dead-control sweep, copy pass, state summary) and `package.json`. Check: all 13 interaction keys pass in `npm run verify`. [IX-001..IX-012, ST-001..ST-014, CP-001..CP-015]
- [x] T-010 Write the flow docs (design, direction with B-004 references and the 40-rule gate, tasks, checklist, analyze report, review) and audit tokens: `designs/001-bird-log/*.md`, `tokens.css`. Check: 104 tokens, 104 used, 0 unused, 0 undefined, 0 raw hex/rgb/hsl in `styles.css`/`index.html`, 0 raw px outside the media query; review PASS with 0 findings. [VR-001..VR-012, CP-001..CP-015, B-004, B-005]
- [x] T-011 Run the final Chromium measurement, save `measurements.json`, review screenshots and state screenshots: `designs/001-bird-log/review-360.png`, `review-1440.png`, `state-loading-360.png`, `state-life-list-360.png`, `state-life-empty-360.png`, `state-places-360.png`, `state-log-form-360.png`, `measurements.json`. Check: all measurements green; 21 dead-control sweeps, 0 dead; screenshots 360×800 and 1440×800; newer than the last code change. [VR-001, VR-010, S-21, S-24]
- [x] T-012 Write `README.md` with paths, measured table, controls and states, references, fonts, credits and honest notes. Check: every number matches `measurements.json`. [CP-015, B-004]

## Coverage

| Requirement | Tasks |
|-------------|-------|
| VR-001 | T-001 |
| VR-002 | T-001 |
| VR-003 | T-001 |
| VR-004 | T-002 |
| VR-005 | T-006, T-008 |
| VR-006 | T-001 |
| VR-007 | T-002, T-008 |
| VR-008 | T-005 |
| VR-009 | T-001, T-004 |
| VR-010 | T-001, T-011 |
| VR-011 | T-002, T-003 |
| VR-012 | T-005 |
| CP-001 | T-001 |
| CP-002 | T-002 |
| CP-003 | T-006 |
| CP-004 | T-002 |
| CP-005 | T-002 |
| CP-006 | T-003 |
| CP-007 | T-003 |
| CP-008 | T-004 |
| CP-009 | T-004 |
| CP-010 | T-004 |
| CP-011 | T-004, T-008 |
| CP-012 | T-007 |
| CP-013 | T-007 |
| CP-014 | T-007 |
| CP-015 | T-001 |
| IX-001 | T-003 |
| IX-002 | T-003 |
| IX-003 | T-003 |
| IX-004 | T-003 |
| IX-005 | T-002 |
| IX-006 | T-001 |
| IX-007 | T-004 |
| IX-008 | T-004 |
| IX-009 | T-004 |
| IX-010 | T-007 |
| IX-011 | T-003 |
| IX-012 | T-001, T-005 |
| ST-001 | T-002 (documented n/a) |
| ST-002 | T-002 (documented n/a) |
| ST-003 | T-002 (documented n/a) |
| ST-004 | T-003 |
| ST-005 | T-003 |
| ST-006 | T-003 |
| ST-007 | T-004 |
| ST-008 | T-004, T-008 |
| ST-009 | T-004 (documented n/a) |
| ST-010 | T-007 (documented n/a) |
| ST-011 | T-007 (documented n/a) |
| ST-012 | T-007 (documented n/a) |
| ST-013 | T-007 |
| ST-014 | T-002, T-008 |
