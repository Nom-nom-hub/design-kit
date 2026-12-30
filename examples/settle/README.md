# Settle — invoice approval desk (web app screen)

A working web app screen built through the Design Kit flow (v0.3.0) for **Settle**, a fictional invoice desk for the six-person design studio **Fieldnote Studio**. Static HTML, CSS and vanilla JS, no build step, no network. Sample data lives in memory and resets on reload.

**One named idea (B-001):** *the app that turns a studio's invoice inbox into one ledger line per bill, with a single Approve click that stamps it and moves the running total.*

## What is here

| Path | What it is |
|------|------------|
| `index.html`, `styles.css`, `app.js` | The working invoice desk (hosted page: `index.html`). |
| `designs/001-invoice-desk/tokens.css` | 106 design tokens imported by the page; all 106 used, 0 raw hex/rgb/hsl or raw px/rem values outside media queries. |
| `designs/001-invoice-desk/design.md` | Brief, audience, 3 real references, real copy, sections, 14 state rows, 12 interactions, 47 requirements, measurable checks. |
| `designs/001-invoice-desk/direction.md` | Named idea, palette with measured contrast ratios, type, layout, app chrome and working controls, references (B-004), 40-rule constitution gate, token map. |
| `designs/001-invoice-desk/tasks.md` | 18 ticked tasks in 3 phases, coverage table for all 47 requirement IDs. |
| `designs/001-invoice-desk/checklist.md` | 25 owner questions, answered Yes by Teck on 2026-12-29, each traced to real IDs. |
| `designs/001-invoice-desk/analyze-report.md` | Read-only cross-check: 8 areas, no findings, `CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0`. |
| `designs/001-invoice-desk/review.md` | Final review: **PASS**, 0 critical / high / medium / low, 0 slop findings under S-01 to S-24, both bar questions answered, references and copy pass checked. |
| `designs/001-invoice-desk/measurements.json` | Raw Chromium measurements (Playwright 1.66.1, Chromium 161.0.8219.4). |
| `designs/001-invoice-desk/review-360.png`, `review-1440.png` | Full-page screenshots at 360 and 1440 CSS px, device pixel ratio 1: 360×2278 and 1440×1010. |
| `interactions.mjs` | Page-specific checks the verifier runs at 360px: approve/reopen, hold/return, filters, search, Sync loading, form errors/save, import banner/success, a dead-control sweep and a copy pass. |
| `verify.mjs` | Headless Chromium measurement script (shared with the other round 3 examples). |
| `fonts/` | Self-hosted `.woff2` subsets (SIL OFL 1.1, from Fontsource). |
| `.designkit/memory/constitution.md` | Ratified Settle constitution v3.0.0 (A-001..A-008, B-001..B-005, S-01..S-24 kept unchanged). |
| `package.json` | `npm run verify` script and dev dependencies. |

## What the screen does

- **Top bar (web app chrome):** brand stamp mark and wordmark "Settle", "Fieldnote Studio · December 2026", working **Sync inbox** button and "MT" initials. No window chrome, no marketing hero, no left rail.
- **Ledger:** five sample invoices, one ledger line each (`[data-row]`, 62px at 1440px). Status tag, supplier, invoice number and category, amount with due date, and the actions that move the bill. The h1 line "4 to approve · £2,940.40 waiting" is computed from the rows, never hardcoded.
- **Row actions:** **Approve invoice** turns the row to Approved, thunks a rotated APPROVED stamp over the tag (220ms) and drops the total to £2,528.40; **Put on hold**, **Return to inbox** and **Reopen invoice** are real moves with live counts, total, status line and focus to the moved row's next button.
- **Filters and search:** All / To approve / On hold / Approved with live counts, and search over supplier, invoice number and category. The On hold filter starts empty and shows a designed empty state ("No invoices on hold." + "Show all invoices"); a no-match search shows "No invoices match “zzz”." + "Clear search".
- **Sync inbox:** 700ms local demo wait: button disabled with spinner and "Checking inbox…", filters and search disabled, 3 pulsing skeleton rows, `aria-busy="true"`, then "Inbox checked at HH:MM — no new invoices. 5 in the desk."
- **Log an invoice:** Supplier, Invoice number, Amount (£), Due date. Empty submit shows four inline errors plus a summary and focuses Supplier; a duplicate number shows "INV-2038 is already in the desk. Use the number printed on the invoice."; a valid bill shows "Saving…" disabled for 450ms, then a new To approve row and "Added LF-330 from Larkspur Framing to the inbox."
- **Import a supplier list:** a `<details>` panel with two prefilled sample rows. Valid lines are added; a bad line raises a list-level banner above the ledger ("Line 2: “twelve pounds” is not an amount. Use digits, for example 184.50."), is skipped, and gets focus.
- **Illustrations:** self-made SVG — the inbox tray with a stamped ledger sheet in the intro panel (196×118), the empty tray in the empty state, and the brand stamp mark. Credited in the intro panel and footer.

## References (B-004)

| Reference | Borrowed trait | Why it fits | Where it shows |
|-----------|----------------|-------------|----------------|
| Xero (https://www.xero.com) | Layout: one-line invoice ledger rows, amount right-aligned, plain status label, running total next to the list. | A studio scans bills by amount and status, not dashboard cards. | `.invoice` grid, computed `#desk-total`, rectangular status tags. |
| Wise (https://wise.com) | Color: deep forest green surfaces with a bright lime action on white. | A money tool reads "settled, not bank-blue"; lime lights the one action that matters. | Pine top bar and strong buttons, lime only on Approve. |
| Things 3 for Mac (https://culturedcode.com/things/) | Type and density: compact rows, one clear title, quiet body type, single obvious action. | The inbox stays calm at 5 to 50 invoices. | 62px rows, 15px supplier over 13px mono meta, one lime action per row. |

## Fonts

| Family | Weights | Used for | File | Source package | License |
|--------|---------|----------|------|----------------|---------|
| Bricolage Grotesque | 700 | Wordmark, h1, h2, stamp | `fonts/bricolage-700.woff2` | `@fontsource/bricolage-grotesque` 6.0.2 | SIL OFL 1.1 |
| Archivo | 400, 500, 600 | UI, body, labels, buttons | `fonts/archivo-{400,500,600}.woff2` | `@fontsource/archivo` 6.0.1 | SIL OFL 1.1 |
| DM Mono | 400, 500 | Amounts, due dates, meta, tags, counts, footer | `fonts/dm-mono-{400,500}.woff2` | `@fontsource/dm-mono` 6.0.0 | SIL OFL 1.1 |

No Inter and no serif. All faces are declared with `@font-face` in `styles.css` and referenced only through `--font-display`, `--font-body` and `--font-mono` in `tokens.css`.

## Measured results

Measured in headless Chromium 161.0.8219.4 (Playwright 1.66.1) at 360×800 and 1440×800, device pixel ratio 1. Raw numbers: `designs/001-invoice-desk/measurements.json`.

| Check | 360px | 1440px |
|-------|-------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none (360 vs 360) | none (1440 vs 1440) |
| Text contrast, lowest ratio | 5.11:1 (`p` footer, `#566A61` on `#EDF2EE`); 0 of 69 fail + 4 placeholders pass | 5.11:1; 0 of 69 fail |
| Tap targets under 44×44 | 0 of 24; smallest 59×44 | 0 of 24; smallest 59×44 |
| 200% zoom at 1440 | n/a | pass: layout 720px, scrollWidth 1440, 0 clipped, 0 off-screen |
| Console / page / request errors | 0 | 0 |
| Fonts in use | Bricolage Grotesque, Archivo, DM Mono | same |
| Slop rules S-01 to S-18 (families 1 and 2) | 0 findings | 0 findings |
| App signals (`appType`, fake chrome, stat cards, dead links) | `web-app`, 0, 0, 0 | same |
| Density | h1 30px, h2 18px, median body 13px, rows 164.2px stacked | h1 30px, h2 18px, median body 13px, rows 62px |
| Reduced motion | pass (0 elements with motion) | pass |

Interaction evidence (`interactions` in `measurements.json`; all `pass`):

| Check | Evidence |
|-------|----------|
| First-viewport control | "Approve invoice" at y=534 at 360px; row `to-approve` → `approved` |
| Approve + reopen | total £2,940.40 → £2,528.40 → £2,940.40; count 4 → 3 → 4; stamp visible; status lines match CP-011 |
| Hold + return | INV-1142 → On hold, total £1,680.40 waiting; back to To approve at £2,940.40 |
| Filters + empty | On hold → 0 rows, "No invoices on hold." → "Show all invoices" → 5 rows; Approved → 1 row; To approve → 4 rows |
| Search + empty | "zzz" → "No invoices match “zzz”." → "Clear search" → 5 rows; "copper" → INV-774 only |
| Sync loading | "Checking inbox…", disabled button/filters/search, 3 skeleton rows, `aria-busy="true"`; then "Inbox checked at HH:MM — no new invoices. 5 in the desk." |
| Form | 4 empty errors + summary; duplicate INV-2038 error; "Saving…" disabled; "Added LF-330 from Larkspur Framing to the inbox."; total £3,036.90 |
| Import | Line 2 "twelve pounds" → banner + LF-330 added + NL-508 skipped; fixed NL-508 added for £240.00; total £3,276.40; 7 rows |
| Dead-control sweep | 19 sweeps, 0 dead |
| Copy pass | 0 vague labels, 0 lorem, 0 placeholder names; 18 control labels listed |

## Reproduce

From this folder (`examples/settle`):

```sh
npm install
npx playwright install chromium
npm run verify
```

`verify` writes `designs/001-invoice-desk/measurements.json`, `review-360.png` and `review-1440.png`, and prints one summary line per width plus the interaction results.

## Host the page

Copy these files with the same relative paths:

```
examples/settle/index.html
examples/settle/styles.css
examples/settle/app.js
examples/settle/fonts/            (6 .woff2 files)
examples/settle/designs/001-invoice-desk/tokens.css
```

The page opens directly from `index.html` (file URL or static host); it needs no server and no network.

## Honest notes

- Settle and Fieldnote Studio are fictional; all five invoices, the two prefilled import rows and the £ amounts are sample content, labelled "Sample data" in the workspace. Data lives in memory and resets on reload; there is no delete, no editing after logging and no currency switch.
- "Sync inbox" is a local 700ms demo wait: no request is made, so a Sync error is documented as n/a (`ST-014`). The list-level error state comes from "Import a supplier list" (`ST-009`).
- The 200% zoom check emulates browser zoom with CSS zoom on the root at 1440px; the ledger/side split uses a container query so the layout collapses to one column at the narrower layout width (720px) instead of squeezing two columns.
- The owner (Teck) completed the checklist answers and the review on 2026-12-29 as part of the walkthrough; the Chromium numbers are the machine's own output.
