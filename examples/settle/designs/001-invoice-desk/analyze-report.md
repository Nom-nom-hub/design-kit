# Analyze report: Settle invoice desk

> Design folder: designs/001-invoice-desk | Date: 2026-12-29 | Command: `npm run verify` in `examples/settle` | Read-only cross-check run after the build
> Browser: Chromium 161.0.8219.4 (Playwright 1.66.1) | Output: `designs/001-invoice-desk/measurements.json`, `review-360.png`, `review-1440.png`
> Files read: `constitution.md` (v3.0.0), `design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md`, `index.html`, `styles.css`, `app.js`

## Verdict: PASS

`CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0` — ready for implement (and already implemented and reviewed; no file was changed by this analysis).

## Summary

| # | Area | Findings |
|---|------|----------|
| 1 | Coverage | No findings. All 47 requirement IDs (VR-001..009, CP-001..012, IX-001..012, ST-001..014) appear in `direction.md` and in at least one task in `tasks.md`; the coverage table in `tasks.md` has 47 rows. |
| 2 | Drift | No findings. Section order matches (8 sections, P1 first); copy, counts and tokens agree: 106 tokens in `tokens.css`, 106 used in `styles.css`/`index.html`/`app.js`, 0 unused, 0 undefined; `direction.md` values match `tokens.css` value for value. |
| 3 | Constitution | No findings. The gate lists every rule ID: C-001..C-003, B-001..B-005, A-001..A-008, S-01..S-24 = 40 rows, all Pass with evidence; violations "None."; section 1 has the named idea sentence. |
| 4 | References (B-004) | No findings. `design.md` section 4 and `direction.md` section 12 both list three named real references (Xero, Wise, Things 3 for Mac) with URL, borrowed trait (layout / color / type-density), fit reason and where each trait shows; none is generic or unnamed. |
| 5 | Copy pass (B-005) | No findings. 12 CP blocks, no lorem ipsum, filler, "coming soon" or placeholder names; every button and control label names its action (18 labels in `copySignals.controls`); headlines name one thing ("Invoice inbox", "One ledger line per bill", "Log an invoice"); totals and counts are computed from the rows, sample data is labelled "Sample data". |
| 6 | App screens (S-19 to S-24) | No findings. Surface and app type declared (`web-app`); chrome is a workspace top bar with no fake browser/window chrome, no marketing left rail, no hero, no marketing footer; density targets met (h1 30px, h2 18px, median body 13px with 11-15px range, rows 62px at 1440px); every list/table/form has empty, loading, error, disabled and success states (ST-001..ST-012; ST-013 and ST-014 documented n/a with reasons); one working control in the first viewport (Approve invoice at 360px y=534); no 3+ big stat-card row (`statCardRows: []`). |
| 7 | Vague words | No findings. Scan of `design.md` and `direction.md` for the banned adjective list: only used as quoted "do not take" notes or inside rule text, never as a direction value. Every choice carries a value, token or measurement. |
| 8 | Missing states and contrast | No findings. Every dynamic part has ST rows: ledger (empty, loading, error via import, disabled, success), rows (three states), form (error, duplicate, saving/disabled, success), import (error, success), controls (disabled during Sync). Contrast pairs in section 2 of `direction.md`: lowest 5.11:1 (`#566A61` on `#EDF2EE`); 69 text nodes and 4 placeholders checked in Chromium, 0 failures. |

## Measured numbers (from `measurements.json`)

| Check | Result |
|-------|--------|
| Overflow 360px | none; `scrollWidth` 360 equals viewport 360 |
| Overflow 1440px | none; `scrollWidth` 1440 equals viewport 1440 |
| Contrast | lowest **5.11:1** (`p` footer line, `#566A61` on `#EDF2EE`, 11px 400); 0 failures of 69 text nodes; 4 placeholders pass (muted `#566A61` on white 5.79:1) |
| Tap targets | 0 failures of 24 at both widths; smallest 59×44 (filter button) |
| 200% zoom at 1440 | pass: layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console errors / page errors / failed requests | 0 / 0 / 0 |
| Fonts | Bricolage Grotesque 700 (5 nodes), Archivo 400/500/600 (34), DM Mono 400/500 (30) |
| Density | h1 30px; h2 18px; body sizes 11-15px with median 13px; rows 62px at 1440px, 164.2px stacked at 360px |
| App signals | `appType: "web-app"`, `fakeChrome: []`, `statCardRows: []`, `placeholderLinks: []`, `missingAnchorTargets: []`, `controlsCount: 18` |
| Product UI | 21 controls in `main`; 19 in the first viewport at 1440px, 9 at 360px |
| Visual mix | 1 illustration (`svg[role="img"]`, 196×118 at 1440px and 360px), 0 images, 0 texture layers, `row-rise` keyframe on 5 rows at load |
| Motion | `row-rise` 0.32s on 5 rows; `stamp-thunk`, `skeleton-pulse` and `spin` defined for the stamp and loading states; reduced motion: 0 elements with motion |
| States | empty, loading, error, disabled, success all reached (`interactions.states.pass: true`) |
| Dead controls | 19 sweeps with a reload before each click; 0 dead |
| Copy signals | lorem 0, placeholder names 0, vague labels 0; 18 control labels listed |
| Structure | 1 h1, 2 h2, landmarks header/main/footer = 1/1/1, 0 unnamed controls |

## Notes

- The two-column ledger + side layout uses `@container (min-width: 1000px)` on `.workspace` so the 200% zoom emulation (720px layout) falls back to one column instead of squeezing two columns; this is why zoom200 passes with 0 clipped and 0 off-screen.
- `visualMix.keyframes` reports `row-rise` only, because only animated elements present at rest are collected by name; the stylesheet also defines `stamp-thunk`, `skeleton-pulse` and `spin`, which start only on Approve and during Sync.
- Loading and the check time are local demo behaviour: no network request is made, which is also why a Sync error is documented as n/a (`ST-014`).
- Screenshots are full-page at 360×800 and 1440×800 viewports, device pixel ratio 1, taken after entrance animations settle.
- No file in the repository was created, edited or deleted by this analysis.
