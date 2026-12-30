# Review: Settle invoice desk

> Design folder: designs/001-invoice-desk | Verdict: **PASS** | Date: 2026-12-29
> Constitution: v3.0.0 | Surface: web app screen (`data-app-type="web-app"`)
> Viewports: 360px, 1440px | Screenshots: `review-360.png`, `review-1440.png` | Raw data: `measurements.json` (Chromium 161.0.8219.4)
> Rule: FAIL if any CRITICAL or HIGH finding exists. Result: 0 critical, 0 high, 0 medium, 0 low, 0 slop findings.

## 1. Verdict

**PASS** — 0 critical, 0 high, 0 medium, 0 low. All 24 slop rules pass, B-001 to B-005 pass, every measurable check is green, and all 19 control sweeps changed the screen.

## 2. The bar to clear (constitution section 5)

Named idea from `direction.md` (B-001):

> The app that turns a studio's invoice inbox into one ledger line per bill, with a single Approve click that stamps it and moves the running total.

| Question | Answer (specific, with selector or measured evidence) | Result |
|----------|------------------------------------------------------|--------|
| What is the one thing you remember? | The lime **Approve invoice** button on the first ledger row and the rotated **APPROVED** stamp that thunks over the row's amber tag when you click it (`[data-row][data-id="INV-2038"] [data-action="approve"]` → `.stamp` visible, `data-status="approved"`), while `#desk-total` drops from "4 to approve · £2,940.40 waiting" to "3 to approve · £2,528.40 waiting" in one click. The stamp is a product object, not decoration: "Reopen invoice" removes it and restores the total to £2,940.40. | Pass |
| Where does the page show the product doing its job? | Everywhere in the first viewport, because the product **is** the working app: `#invoice-list` renders 5 ledger rows (4 To approve, 1 Approved); the first-viewport control **Approve invoice** sits at y=534 at 360px and changes the row, stamp, counts and running total; **Put on hold** / **Return to inbox** move a bill at £1,680.40 waiting; `#sync-btn` runs a 700ms loading state with 3 skeleton rows; `#invoice-form` adds LF-330 from Larkspur Framing for £96.50; `#import-submit` adds rows and raises `#import-error` for the bad line. 19 controls in the first viewport at 1440px, 9 at 360px; 19/19 sweeps changed visible state. | Pass |

### References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait | Why it fits | Where it shows on screen | Result |
|---|------------------------------------------|----------------|-------------|--------------------------|--------|
| 1 | Xero (https://www.xero.com) | Layout: one-line invoice ledger rows with the amount right-aligned beside a plain status label, running total next to the list. | A studio scans bills by amount and status, not by dashboard cards; one ledger line per bill reads like a paper invoice book. | `.invoice` grid (tag / supplier+meta / right-aligned amount+due / actions), computed `#desk-total`, rectangular status tags; rows 62px at 1440px. | Pass |
| 2 | Wise (https://wise.com) | Color: deep forest green surfaces with a bright lime action on white. | A money tool should read "settled, not bank-blue"; lime lights the one action that matters without a second accent. | `--color-pine` top bar and primary buttons; `--color-lime` on `.btn--approve` only (plus brand-mark base and art ribbon); white panels on mint `#EDF2EE`. | Pass |
| 3 | Things 3 for Mac (https://culturedcode.com/things/) | Type and density: compact rows, one clear title per row, quiet body type, single obvious action. | The inbox must stay calm at 5 to 50 invoices; density comes from rhythm, not tiny text or decoration. | 62px rows at 1440px; 15px supplier title over 13px mono meta; one lime action per row; no sidebar navigation. | Pass |

All three references are named real products with URLs, a specific borrowed trait and a fit reason; all three traits are visible on the running screen. No generic or unnamed reference is used.

### Copy pass (B-005)

| Check | Evidence (quote the string and selector) | Result |
|-------|-------------------------------------------|--------|
| No lorem ipsum, filler, "coming soon" or placeholder names | Verifier `copySignals`: `loremHits: []`, `placeholderNameHits: []`, `fillerHits: []` at 360 and 1440. Every row uses real supplier names (Ravenswood Paper, Halden Studio Lighting, Copperline Couriers, Juniper Type Foundry, Fieldnote Print Co.) and invoice numbers. | Pass |
| Every button, tab and menu label names what really happens | Clicked all 19 controls: "Approve invoice" stamps the row and drops the total; "Put on hold" sets On hold and changes its buttons to "Approve invoice" + "Return to inbox"; "Return to inbox" restores; "Reopen invoice" removes the stamp; "Sync inbox" → "Checking inbox…" and back; "Add to inbox" → "Saving…" then adds the row; "Import rows" adds valid lines or raises the line banner; "Show all invoices" / "Clear search" leave the empty state; "Skip to the invoice desk" moves focus to `#main`. Verifier `vagueControls: []`. | Pass |
| Every headline names one concrete thing | `h1#desk-title` "Invoice inbox"; `h2#intro-title` "One ledger line per bill"; `h2#form-title` "Log an invoice"; detail heading inside the empty panel "No invoices on hold." / "No invoices match “zzz”.". No slogan or mood headline. | Pass |
| Every number, price, count and claim is true, computed, or marked sample | `#desk-total` is summed from `to-approve` rows: 412.00 + 1,260.00 + 148.40 + 1,120.00 = £2,940.40; after approving INV-2038 it reads £2,528.40; after adding £96.50 it reads £3,036.90; filter counts are `5 / 4 / 0 / 1` computed from rows; the header tag says "Sample data"; the footer says "sample data, resets on reload"; no invented user counts, ratings or uptime. | Pass |

No copy finding: no filler, no vague label, no label that promises something else, no invented number. The copy pass stands.

## 3. Measured checks

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none | 360 vs 360 | 1440 vs 1440 | Pass |
| Text contrast (lowest ratio) | >= 4.5:1 | 5.11:1 (`p` footer, `#566A61` on `#EDF2EE`, 11px 400), 0/69 fail, 4 placeholders pass | 5.11:1, 0/69 fail | Pass |
| Tap targets under 44x44px | 0 | 0 of 24; smallest 59×44 (filter button) | 0 of 24; smallest 59×44 | Pass |
| 200% zoom: sideways scroll / clipped text | none | n/a | layout 720px, scrollWidth 1440, 0 clipped, 0 off-screen | Pass |
| Console errors / page errors / failed requests | 0 | 0 | 0 | Pass |
| Dead controls (used every control once) | 0 | 19 sweeps, 0 dead | same build | Pass |
| Empty state shown | yes | "No invoices on hold." (filter) and "No invoices match “zzz”." (search) | same | Pass |
| Loading state shown | yes | Sync: "Checking inbox…", 3 skeleton rows, `aria-busy="true"`, foot "Checking the inbox…" | same | Pass |
| Error state shown | yes | Form: "Fix 4 fields before adding this invoice: supplier, invoice number, amount, due date." / duplicate "INV-2038 is already in the desk. Use the number printed on the invoice."; list banner: "Line 2: “twelve pounds” is not an amount. Use digits, for example 184.50." | same | Pass |
| Disabled state shown | yes | Sync button/filters/search during Sync; "Saving…" disabled for 450ms | same | Pass |
| Success state shown | yes | Approve stamp + status line; add "Added LF-330 from Larkspur Framing to the inbox."; import "Imported 1 invoice from the supplier list." | same | Pass |
| Images / drawn illustrations / product UI on screen | product visible | 1 illustration 196×118; 9 controls in first viewport; 21 controls in main | 1 illustration 196×118; 19 controls in first viewport; 21 controls in main | Pass |
| Motion and reduced motion | on, off under reduce | 5 rows rise 0.32s; reduced motion 0 elements with motion | same | Pass |

### App screen checks

| Check | Target | Measured / evidence | Result |
|-------|--------|---------------------|--------|
| App type and chrome (`S-19`, `S-23`) | workspace top bar; no fake chrome, hero, marketing footer or left rail | `data-app-type="web-app"`; `fakeChrome: []`; sticky deep-pine top bar (wordmark, "Fieldnote Studio · December 2026", Sync inbox, avatar MT); footer is one 11px demo line; no title bar, window controls, browser bar or device status bar. | Pass |
| Density (`S-23`) | body 13-16px, headings 18-28px (h1 <= 40px), desktop rows 32-48px where a desktop app; web app rows 62px | `h1` 30px Bricolage 700; `h2` 18px; body sizes 11/12/13/14/15px, median 13px; `[data-row]` 62px at 1440px (164.2px stacked at 360px); 44px controls. | Pass |
| First-viewport working control (`S-24`) | before → after with selector | 360px: `[data-row][data-id="INV-2038"] [data-action="approve"]` at y=534; before row `to-approve`, total "4 to approve · £2,940.40 waiting" → after row `approved`, `.stamp` visible, total "3 to approve · £2,528.40 waiting". | Pass |
| Lists, tables and forms states (`S-22`) | each list/table/form reaches empty, loading, error, disabled, success, or n/a: reason | Ledger: empty (On hold, no-match search), loading (Sync), error (import banner above list); form: error (empty + duplicate), disabled ("Saving…"), success (row + line); Sync error n/a: local demo sync makes no request (`ST-014`); first-load loading n/a: static local sample data (`ST-013`). | Pass |
| Stat-card rows (`S-20`) | 0 | `statCardRows: []`; the running total is one 15px text line, not a card. | Pass |
| Control click-through (`S-21`) | control → label → visible result | 19 sweeps with a reload before each: skip link → hash `#main`; Sync → "Checking inbox…" + skeleton; filters → rows + `aria-pressed` + empty states; 9 row buttons → status/stamp/total; Add to inbox → error summary; Import a summary → panel opens; Import rows → success line. 0 dead. | Pass |

## 4. Slop list (constitution section 4)

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero | Pass | `gradients: 0` at both widths; every computed `background-image` is `none`. |
| S-02 | Three icon cards in a row | Pass | `threeItemRows: 0`. |
| S-03 | Fake stat cards | Pass | `bigNumbers: 0`; totals computed from rows and labelled "Sample data". |
| S-04 | Emoji in headings, buttons or titles | Pass | `emojiCount: 0`. |
| S-05 | Everything centered | Pass | 18 text blocks, 0 centered (13 start, 5 controls); all headings and body copy left aligned. |
| S-06 | Glass blur panels | Pass | `backdropBlur: 0`; panels are solid white. |
| S-07 | Inter as the only font | Pass | Bricolage Grotesque 700 + Archivo 400/500/600 + DM Mono 400/500 loaded. |
| S-08 | Gradient logo wordmark | Pass | Wordmark is white Bricolage text on pine; brand mark is solid lime/white SVG, 0 SVG gradients. |
| S-09 | Filler copy | Pass | `fillerHits: 0`; no "unlock", "level up", "seamlessly", "AI-powered". |
| S-10 | Generic stock hero art | Pass | `images: 0`; both illustrations are self-made SVG with `<title>`/`<desc>` and credits. |
| S-11 | Default Tailwind indigo/slate palette | Pass | `defaultPaletteHits: []`. |
| S-12 | Pill badge eyebrow above the title | Pass | `pillCount: 0`; tags 4px radius, buttons 6px, avatar 36×36 circle is not a text pill. |
| S-13 | Cream + terracotta "warm" default palette | Pass | `warmDefault.hit: false`; page `#EDF2EE` (hue 132°, sat 16%, light 94%), accents pine/lime/amber; no rust accent. |
| S-14 | Oversized editorial serif hero with no visual anchor | Pass | h1 30px Bricolage 700 (not serif); first viewport has ledger controls. |
| S-15 | Product landing page that never shows the product working | Pass | It is the working app: 21 controls in `main`, approve/hold/reopen/log/import all change state in Chromium. |
| S-16 | Entire look made of words and rules | Pass | 1 illustration (196×118), `row-rise` keyframe on 5 rows at load (plus 3 more keyframes for stamp/loading), 21 product controls in main. |
| S-17 | Numbered 1-2-3 "how it works" list as main proof | Pass | `numberedProof: 0`; no ordered list. |
| S-18 | Two pricing cards side by side | Pass | `twoPriceCards: 0`. |
| S-19 | Fake or decorative chrome | Pass | `appType: web-app`, `fakeChrome: []`; no `[data-titlebar]`, `[data-window-controls]`, `[data-device-status]`; no browser bar. |
| S-20 | Rows of big stat cards as the dashboard | Pass | `statCardRows: []`; first content is the ledger and the form. |
| S-21 | Dead controls | Pass | 19 control sweeps (every control on the loaded screen, and Import rows re-run with the import panel open), 0 dead; `placeholderLinks: []`, `missingAnchorTargets: []`. |
| S-22 | List, table or form without its states | Pass | Empty (On hold, no match), loading (Sync, 3 skeleton rows), error (form empty, duplicate, import banner), disabled (Sync controls, "Saving…"), success (stamp, add, import). Sync error and first-load loading are n/a with reasons in ST-013/ST-014. |
| S-23 | Marketing chrome or density inside an app screen; chrome that does not fit the app type | Pass | Sticky workspace top bar only; no hero, no marketing footer, no left rail; h1 30px, h2 18px, median body 13px, rows 62px at 1440px; web app chrome matches the web app type. |
| S-24 | Static app mock with no working task control | Pass | First-viewport control "Approve invoice" at 360px y=534 changes the row, stamp and total; every visible control changes state. |

## 5. Constitution check

| Rule | Result | Evidence |
|------|--------|----------|
| C-001 | Pass | First screen is the 5-row ledger with tags, amounts and actions. |
| C-002 | Pass | No stat cards, charts, marketing or left rail; one h1; one demo footer line. |
| C-003 | Pass | Lime fill only on Approve invoice (plus brand mark base and art ribbon); Sync/Add use pine. |
| B-001 | Pass | Named idea quoted in section 2. |
| B-002 | Pass | Working ledger, row actions, form and import in the first viewport at both widths. |
| B-003 | Pass | Both bar questions answered with selectors and measured values. |
| B-004 | Pass | Xero, Wise, Things 3 for Mac with borrowed trait, fit reason and where each shows; all three visible. |
| B-005 | Pass | Copy pass table above; 0 filler, 0 placeholder names, 0 vague labels, 0 invented numbers; labels match real actions. |
| A-001 | Pass | Lowest 5.11:1, 0 failures of 69 text nodes and 4 placeholders. |
| A-002 | Pass | No sideways scroll at 360 or 1440. |
| A-003 | Pass | 0 failures of 24 tap targets, smallest 59×44. |
| A-004 | Pass | 200% zoom: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen. |
| A-005 | Pass | 3px outline with 2px offset, lime on pine; focus moves to Reopen invoice after Approve and to the first invalid field after an empty submit. |
| A-006 | Pass | One h1, two h2, header/main/footer = 1/1/1, 0 unnamed controls. |
| A-007 | Pass | Reduced motion: 0 elements with motion. |
| A-008 | Pass | Empty, loading, error, disabled and success states all reached. |
| S-01..S-12 | Pass | All 12 family-1 rules pass; see the slop table: 0 gradients, 0 three-item card rows, 0 big numbers, 0 emoji, 0 centered blocks, 0 backdrop blur, 3 font families, plain wordmark, 0 filler, self-made art, no default palette, 0 pills. |
| S-13..S-18 | Pass | All 6 family-2 rules pass: no cream+rust, 30px non-serif h1, product working, illustration + motion + UI present, 0 numbered proofs, 0 price cards. |
| S-19..S-24 | Pass | All 6 family-3 rules pass: no fake chrome, 0 stat-card rows, 19/19 controls work, states for ledger and form, web app chrome and density, working task control in the first viewport. |

All 24 slop rules (`S-01` to `S-24`) and all bar rules (`B-001` to `B-005`) are Pass; the full gate with 40 rows is in `direction.md` section 13 and matches this table.

## 6. Findings

| ID | Severity | Rule / Requirement | Finding | Where (selector or file) | Fix |
|----|----------|--------------------|---------|--------------------------|-----|
| — | — | — | None. 0 critical, 0 high, 0 medium, 0 low. | — | — |

## 7. What works (keep)

- The stamp moment: `.btn--approve` click → rotated APPROVED stamp over the tag, total drops from £2,940.40 to £2,528.40, focus lands on "Reopen invoice".
- The running total is the only summary and it is computed from the ledger, so the screen never drifts from its data.
- Empty states are designed (self-made tray drawing, specific copy, a button that goes somewhere): On hold filter and no-match search both work.
- The form and import panel handle real mistakes with precise copy and focus: four empty errors, a duplicate invoice number, and a bad import line that names the line and the amount.
- The two-column layout collapses through a container query on narrow or zoomed layouts, so 200% zoom at 1440 passes with 0 clipped and 0 off-screen.
- Skeleton loading, disabled controls and a check-time status line make "Sync inbox" feel like a real tool, and it is honest about being a local demo.

## 8. Next action

- The owner checks the page in a browser at `examples/settle/index.html` (or the hosted copy) and confirms the feel before sharing it.
- When hosting, copy `index.html`, `styles.css`, `app.js`, `fonts/` and `designs/001-invoice-desk/tokens.css` with the same relative paths.
- If the desk later gets a network or real data, replace the local Sync wait with the real request and its error state (ST-014 becomes a real state).
