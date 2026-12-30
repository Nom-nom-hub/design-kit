# Design: Settle invoice desk

> Design ID: 001 | Slug: invoice-desk | Status: clarified | Date: 2026-12-29 | Round 3
> Flow: `design.md` -> `clarify` -> `direction.md` + `tokens.css` -> `tasks.md` -> `checklist.md` -> implement -> `review.md`
> This file says WHAT and WHY. No tech choices: no hex colors, no font names, no frameworks, no CSS libraries.

## 1. One-line brief

- Surface: web app screen (`data-app-type="web-app"`).
- Brief: a working invoice approval desk for Fieldnote Studio, a fictional six-person design studio: the studio manager must see every bill on one ledger line, approve or hold it with one click, stamp it, and log or import a new invoice without leaving the screen.

**Named idea (B-001):** The app that turns a studio's invoice inbox into one ledger line per bill, with a single Approve click that stamps it and moves the running total.

## 2. Who it is for

- Primary person: Mara Tan, studio manager at Fieldnote Studio. She pays the bills on the last Tuesday of the month between client calls.
- What she already knows: suppliers, invoice numbers, due dates and what "on hold" means. She does not want a finance course or a chart.
- What she needs to understand in 10 seconds: which bills are waiting, how much is waiting, and which button approves one.
- Context and device: a laptop at the studio desk in the afternoon; sometimes her phone at 360px while she opens the post. She is on a task, not browsing.

## 3. The feeling, in plain words

- A ledger sheet laid on a mint desk: deep pine top bar, white paper panels, thin ruled borders, a lime highlighter on the one action that matters.
- Counted, not decorated: amounts and invoice numbers in a mono face, right-aligned; statuses as small rectangular tags, never rainbow chips.
- The stamp is the reward: approving a bill thunks an "APPROVED" rubber stamp over its status tag and the running total drops at once.
- Same rhythm at 5 bills and at 50: one line per bill, a right-hand column that holds the illustration, the log form and the import panel.

## 4. Real references (3, never invented)

| # | Reference (name + URL or exact product) | What is borrowed (layout / type / color / motion) | Why it fits this product | Do not take |
|---|------------------------------------------|---------------------------------------------------|--------------------------|-------------|
| 1 | Xero (https://www.xero.com) | Layout: one-line invoice ledger rows with the amount right-aligned and a plain status label beside each row, with the running total kept next to the list. | A two-person studio scans bills by amount and status, not by dashboard cards; one ledger line per bill is how a paper invoice book already reads. | Its dense mega-nav, blue brand chrome and upsell banners. |
| 2 | Wise (https://wise.com) | Color: deep forest green surfaces with a bright lime-green action on white, high contrast and direct. | This is a money tool; forest plus lime says "settled, not bank-blue", and lights up the one action that matters (Approve) without a second accent fighting it. | Its card marketing, oversized display numbers and card imagery. |
| 3 | Things 3 for Mac (https://culturedcode.com/things/) | Type and density: compact rows, one clear title per row, quiet body type and a single obvious action. | The inbox must stay readable at 5 to 50 invoices; density comes from rhythm and alignment, not tiny text or decoration. | Its sidebar navigation, rounded card stacks and no-data philosophy. |

## 5. Content

| CP ID | Where | Copy |
|-------|-------|------|
| CP-001 | Top bar | Wordmark "Settle"; studio line "Fieldnote Studio · December 2026"; initials "MT" (title "Mara Tan, studio manager"); top bar action "Sync inbox" (busy: "Checking inbox…"). |
| CP-002 | Heading | Heading "Invoice inbox"; running total "4 to approve · £2,940.40 waiting" (computed from the rows); tag "Sample data". |
| CP-003 | Ledger bar | Filters "All 5", "To approve 4", "On hold 0", "Approved 1" (live counts); search placeholder and accessible name "Search supplier or invoice number"; default status line "5 invoices in the desk · 4 waiting for approval." |
| CP-004 | Ledger rows (sample data) | Ravenswood Paper · INV-2038 · Print & paper · £412.00 · Due 8 Jan 2027 · To approve. Halden Studio Lighting · INV-1142 · Studio hire · £1,260.00 · Due 5 Jan 2027 · To approve. Copperline Couriers · INV-774 · Deliveries · £148.40 · Due 12 Jan 2027 · To approve. Juniper Type Foundry · INV-2210 · Type licence · £1,120.00 · Due 1 Feb 2027 · To approve. Fieldnote Print Co. · INV-1099 · Proof prints · £86.00 · Due 15 Jan 2027 · Approved. |
| CP-005 | Row controls | Actions "Approve invoice", "Put on hold", "Return to inbox", "Reopen invoice"; status tags "To approve", "On hold", "Approved"; hidden stamp text "Approved"; ledger foot "Showing 5 of 5 invoices". |
| CP-006 | Intro panel | Illustration caption alt "An invoice tray with a stamped ledger sheet"; heading "One ledger line per bill"; body "Approve, hold or reopen a bill. The total beside the list follows every row marked To approve."; credit "Illustration: self-made SVG." |
| CP-007 | Log form | Heading "Log an invoice"; hint "Adds a bill to the top of the inbox as To approve."; labels "Supplier", "Invoice number", "Amount (£)", "Due date"; placeholders "Ravenswood Paper", "INV-2041", "412.00"; button "Add to inbox" (busy "Saving…"). |
| CP-008 | Form errors and success | "Enter the supplier name." / "Enter the invoice number." / "INV-2038 is already in the desk. Use the number printed on the invoice." / "Enter the amount, for example 412.00." / "Use digits only, for example 412.00." / "Enter an amount above £0." / "Pick a due date, for example 2027-01-20." / "Use a real date in YYYY-MM-DD form." Summary: "Fix 4 fields before adding this invoice: supplier, invoice number, amount, due date." Success: "Added LF-330 from Larkspur Framing to the inbox." |
| CP-009 | Import panel | Summary "Import a supplier list"; hint "One invoice per line: Supplier, Invoice number, Amount, Due date (YYYY-MM-DD)."; label "Invoice rows"; prefilled rows "Larkspur Framing, LF-330, 96.00, 2027-01-19" and "Northlight Photographic, NL-508, 240.00, 2027-01-22"; button "Import rows"; errors "Line 2: “twelve pounds” is not an amount. Use digits, for example 184.50." and "Line N: expected four fields: Supplier, Invoice number, Amount, Due date." / duplicate and date variants; success "Imported 1 invoice from the supplier list." |
| CP-010 | Empty states | On hold: "No invoices on hold." / "Every logged invoice is in the inbox or approved. Pick a filter to see them." / "Show all invoices". No match: "No invoices match “zzz”." / "Check the spelling, or search by invoice number, supplier or category." / "Clear search". Also "No approved invoices yet." and "Nothing waiting for approval." with "Show all invoices". |
| CP-011 | Status line after actions | Approve: "Invoice INV-2038 from Ravenswood Paper approved." Hold: "Invoice INV-1142 from Halden Studio Lighting put on hold." Return: "Invoice INV-1142 from Halden Studio Lighting returned to the inbox." Reopen: "Invoice INV-2038 from Ravenswood Paper reopened for approval." Add: "Invoice LF-330 from Larkspur Framing added to the inbox." Import: "Imported 1 invoice from the supplier list." Sync: "Inbox checked at HH:MM — no new invoices. 5 in the desk." |
| CP-012 | Ledger foot and footer | Foot "Showing 5 of 5 invoices" (busy "Checking the inbox…"); footer "Settle demo · sample data, resets on reload · Illustration and stamp mark: self-made SVG." |

## 6. Sections in order

| Order | Section | Priority | Job (one line) | Requirements |
|-------|---------|----------|----------------|--------------|
| 1 | Top bar | P1 | Name the app, the studio and the month; hold "Sync inbox"; no window or browser chrome. | CP-001, VR-001, IX-008 |
| 2 | Heading and running total | P1 | Say what the screen is and how much is waiting, computed from the rows. | CP-002, VR-002, IX-001, IX-003 |
| 3 | Ledger bar | P1 | Filter by status and search; show live counts. | CP-003, VR-001, IX-005, IX-006 |
| 4 | Invoice ledger | P1 | One ledger line per bill with status, amount, due date and the action that moves it; approve stamps the row. | CP-004, CP-005, CP-010, CP-011, VR-003, VR-005, VR-006, ST-001..ST-003, ST-008, IX-001..IX-007 |
| 5 | Intro panel | P2 | One line and a self-made drawing explain the desk and credit the art. | CP-006, VR-004 |
| 6 | Log an invoice | P1 | A working form that adds a bill with inline errors, a busy state and a success line. | CP-007, CP-008, ST-004..ST-007, IX-009, IX-011 |
| 7 | Import a supplier list | P2 | Paste rows to add several bills; a bad line shows a list-level error banner and is skipped. | CP-009, CP-011, ST-009, ST-010, IX-010 |
| 8 | Footer | P2 | Mark the data as a sample and credit the art. | CP-012, VR-009 |

If only P1 ships, the screen still does the whole job: see the bills, approve, hold, reopen, filter, search and log one invoice.

## 7. States

| ST ID | Part | State | What the person sees | Copy |
|-------|------|-------|----------------------|------|
| ST-001 | Ledger | Empty: On hold filter | Designed empty panel with self-made tray drawing, title, body and a button back to all rows. | "No invoices on hold." / "Every logged invoice is in the inbox or approved. Pick a filter to see them." / "Show all invoices" |
| ST-002 | Ledger | Empty: search with no match | Same designed panel with search copy and "Clear search" button. | "No invoices match “zzz”." / "Check the spelling, or search by invoice number, supplier or category." / "Clear search" |
| ST-003 | Ledger | Loading: Sync inbox | Sync button disabled with spinner and "Checking inbox…"; filters and search disabled; 3 skeleton rows pulse; list `aria-busy="true"`; foot changes. | "Checking inbox…" / foot "Checking the inbox…" |
| ST-004 | Form | Error: empty submit | Four inline messages, crimson borders, summary above the button, focus on Supplier. | "Fix 4 fields before adding this invoice: supplier, invoice number, amount, due date." |
| ST-005 | Form | Error: duplicate number | Only the invoice number field is invalid; summary names one field; focus on Invoice number. | "INV-2038 is already in the desk. Use the number printed on the invoice." |
| ST-006 | Form | Disabled: saving | "Add to inbox" turns grey-green, reads "Saving…" and cannot be pressed for 450ms. | "Saving…" |
| ST-007 | Form | Success: invoice added | Row appears at the top of the ledger; form resets; success line under the button gets focus. | "Added LF-330 from Larkspur Framing to the inbox." |
| ST-008 | Rows | Row states | To approve (amber tag; Approve invoice + Put on hold), On hold (grey tag; Approve invoice + Return to inbox), Approved (pine tag hidden under the rotated APPROVED stamp; Reopen invoice). | "To approve" / "On hold" / "Approved" |
| ST-009 | Import | Error: bad line | List-level banner above the ledger names the line and the problem; valid lines are added, the bad line is skipped; focus moves to the banner. | "Line 2: “twelve pounds” is not an amount. Use digits, for example 184.50." |
| ST-010 | Import | Success: rows added | Valid rows land at the top of the ledger; success line under the import button; banner hidden. | "Imported 1 invoice from the supplier list." |
| ST-011 | Controls | Disabled: during Sync | Sync button, four filters and search are disabled; all other controls stay live. | n/a: covered by ST-003 copy |
| ST-012 | Ledger | Empty: Approved or To approve filter | Same designed panel with filter-specific copy and "Show all invoices". | "No approved invoices yet." / "Nothing waiting for approval." |
| ST-013 | Page | Loading on first load | n/a: static file with local sample data; no request waits. The only wait is the local demo sync (ST-003). | n/a |
| ST-014 | Ledger | Error on Sync | n/a: the local demo sync makes no request, so it cannot fail. List-level errors come from the import (ST-009). | n/a |

## 8. Interactions

| IX ID | Control label | Action | Trigger | Visible result | Keyboard / touch |
|-------|---------------|--------|---------|----------------|------------------|
| IX-001 | Approve invoice | Mark a bill approved | Click / Enter / Space on `[data-action="approve"]` | Row tag becomes Approved, APPROVED stamp thunks in, 220ms; counts and running total drop; status line updates; focus moves to "Reopen invoice". | Native button, 44px high. |
| IX-002 | Reopen invoice | Return an approved bill to To approve | Click `[data-action="reopen"]` | Stamp removed, tag To approve, actions back to Approve invoice + Put on hold, counts and total rise. | Native button. |
| IX-003 | Put on hold | Park a bill without approving it | Click `[data-action="hold"]` | Tag On hold; actions Approve invoice + Return to inbox; waiting total and counts drop; status line says put on hold. | Native button. |
| IX-004 | Return to inbox | Move a held bill back to To approve | Click `[data-action="return"]` | Tag To approve; counts, total and actions restore; status line says returned. | Native button. |
| IX-005 | All / To approve / On hold / Approved | Filter the ledger | Click a filter button | Rows filter; `aria-pressed` moves; empty state appears when the filter has none; counts stay live. | Native buttons; active filter has pine fill. |
| IX-006 | Search supplier or invoice number | Filter by text | Type in the search input | Rows filter on supplier, number or category; no match shows ST-002. | Input, 44px; `aria-label`. |
| IX-007 | Show all invoices / Clear search | Leave an empty state | Click `#empty-action` | All rows return and "All" gets focus; or search clears and the input gets focus. | Native button. |
| IX-008 | Sync inbox | Check the demo inbox | Click `#sync-btn` | 700ms busy: label "Checking inbox…", spinner, disabled filters/search, 3 skeleton rows; then focus returns to the button and the status line shows the check time. | Native button; focus ring lime on pine. |
| IX-009 | Add to inbox | Add a bill from the form | Submit `#invoice-form` | Empty or duplicate fields show inline errors + summary; a valid bill shows "Saving…" for 450ms, then a new To approve row at the top, a success line and a reset form. | Native form; focus moves to the first invalid field or the success line. |
| IX-010 | Import rows | Add bills from pasted lines | Click `#import-submit` inside the details panel | Valid lines are added; bad lines are listed in the banner above the ledger and skipped; success line when anything was added. | Native button inside a native `<details>`; 52px summary. |
| IX-011 | Supplier / Invoice number / Amount / Due date | Type and correct | Input in any field | Typing clears that field's error and `aria-invalid`; amount accepts digits with up to 2 decimals; due date uses the native date input. | Standard inputs, 44px high, labels linked. |
| IX-012 | Skip to the invoice desk | Skip the top bar | Tab to `a.skip-link`, Enter | Main moves into view and takes focus (`#main`). | Visible on focus at the top of the page. |

## 9. Requirements

### Visual (VR)

| ID | Priority | Requirement |
|----|----------|-------------|
| VR-001 | P1 | Web app workspace: sticky deep-pine top bar, mint page, white ledger panel and white side panels; no marketing hero, marketing footer or left rail. |
| VR-002 | P1 | Type roles: Bricolage Grotesque 700 for the wordmark, h1 and panel headings; Archivo for UI and body text at 13-15px; DM Mono for amounts, due dates, tags, counts and meta at 11-13px. No Inter-only and no serif. |
| VR-003 | P1 | Ledger rows: status tag, supplier with invoice number and category, right-aligned amount with due date below, actions at the right; 62px row height at 1440px. |
| VR-004 | P1 | Self-made SVG: inbox-tray illustration in the intro panel (196x118 at 1440), empty-tray illustration in the empty state (168px wide), brand stamp mark in the top bar; all credited. |
| VR-005 | P2 | Tags are rectangular (4px radius): amber for To approve, cool grey for On hold, pine on white for Approved; Approved rows show a rotated bordered APPROVED stamp over the tag. |
| VR-006 | P2 | Motion: 320ms row rise on first load and new rows, 220ms stamp thunk, skeleton pulse and sync spinner only while loading, 140ms hover/press; reduced motion turns all of it off. |
| VR-007 | P2 | 360px layout: top bar wraps to two rows, filters wrap, each row stacks status and amount, supplier and meta, then actions; no sideways scroll. |
| VR-008 | P2 | Focus-visible: 3px pine outline with 2px offset on every control, lime on the top bar, never removed without a replacement. |
| VR-009 | P2 | Footer line inside the app in 11px mono muted ink; the running total, counts and status line are always computed from the rows. |

### Content (CP)

| ID | Priority | Requirement |
|----|----------|-------------|
| CP-001 | P1 | Top bar copy is exactly CP-001 (wordmark, studio line, initials, Sync inbox, Checking inbox…). |
| CP-002 | P1 | Heading, computed running total and "Sample data" tag match CP-002. |
| CP-003 | P1 | Filters, live counts, search placeholder and default status line match CP-003. |
| CP-004 | P1 | Five sample invoices match CP-004 exactly (supplier, number, category, amount, due date, status). |
| CP-005 | P1 | Row action labels, status tags, stamp text and ledger foot match CP-005. |
| CP-006 | P1 | Intro panel heading, body, credit and illustration names match CP-006. |
| CP-007 | P1 | Log form heading, hint, labels, placeholders and button labels match CP-007. |
| CP-008 | P1 | Every form error, the summary, the busy label and the success line match CP-008. |
| CP-009 | P2 | Import panel summary, hint, label, prefilled rows, button, error messages and success line match CP-009. |
| CP-010 | P2 | Every empty state title, body and button matches CP-010. |
| CP-011 | P2 | Every status line after actions and Sync matches CP-011. |
| CP-012 | P2 | Ledger foot and footer line match CP-012. |

### Interaction (IX)

| ID | Priority | Requirement |
|----|----------|-------------|
| IX-001 | P1 | Approve invoice moves the row to Approved, shows the stamp, updates counts, total and status line, and focuses Reopen invoice. |
| IX-002 | P1 | Reopen invoice moves the row back to To approve, removes the stamp and restores counts, total and status line. |
| IX-003 | P1 | Put on hold moves the row to On hold, changes its actions, updates counts, total and status line. |
| IX-004 | P1 | Return to inbox moves the row back to To approve and restores counts, total and status line. |
| IX-005 | P1 | Filters switch the visible rows, `aria-pressed`, counts and empty state. |
| IX-006 | P1 | Search filters by supplier, invoice number or category and shows the no-match empty state. |
| IX-007 | P1 | The empty-state button either clears the search or shows all invoices, and moves focus to the right control. |
| IX-008 | P1 | Sync inbox disables controls and shows 3 skeleton rows for 700ms, then restores the list and writes the check time. |
| IX-009 | P1 | The form validates fields and duplicates, shows a saving state for 450ms, then adds the row, resets the form and shows success. |
| IX-010 | P2 | Import rows adds valid lines, skips bad lines, shows a focused banner naming the line and problem, or a success line. |
| IX-011 | P2 | Typing clears a field error; amount and date rules accept only real values. |
| IX-012 | P2 | The skip link moves focus to the main workspace. |

### States (ST)

| ID | Priority | Requirement |
|----|----------|-------------|
| ST-001 | P1 | On hold filter shows the designed empty ledger state with "Show all invoices". |
| ST-002 | P1 | Search with no match shows the designed empty state with "Clear search". |
| ST-003 | P1 | Sync shows the loading state: disabled button and filters, spinner, 3 skeleton rows, aria-busy. |
| ST-004 | P1 | Empty form submit shows four inline errors, a summary, aria-invalid and focus on Supplier. |
| ST-005 | P1 | Duplicate invoice number shows one inline error, a one-field summary and focus on Invoice number. |
| ST-006 | P1 | Saving shows the disabled "Saving…" button. |
| ST-007 | P1 | Success shows the new row and the focused success line. |
| ST-008 | P1 | Rows show To approve, On hold and Approved with their tags, actions and stamp. |
| ST-009 | P2 | A bad import line shows the list-level banner, skips that line and adds the valid lines. |
| ST-010 | P2 | A good import shows the success line and the new rows. |
| ST-011 | P2 | Sync disables the sync button, filters and search; everything else stays live. |
| ST-012 | P2 | Approved and To approve filters show their own empty copy when emptied. |
| ST-013 | P2 | Initial page loading is n/a: static local sample data, no request waits (only the demo Sync waits, ST-003). |
| ST-014 | P2 | A Sync error is n/a: the local demo sync makes no request; list-level errors come from Import (ST-009). |

## 10. Success checks (measurable)

- [x] Text contrast is at least 4.5:1 against its background (3:1 for text 24px+ or 19px+ bold).
- [x] No sideways scroll at 360px wide (and at 1440px wide).
- [x] Every tap target is at least 44x44px at 360px wide.
- [x] Empty and error states are shown and readable.
- [x] Text stays readable at 200% zoom; no clipped or hidden text.
- [x] Every visible control changes what its label says, and using every control once leaves none dead (19 controls, 0 dead).
- [x] Every list, table and form reaches its empty, loading, error, disabled and success states (ST-001 to ST-012; ST-013 and ST-014 explained).
- [x] The first viewport shows the real working task; chrome fits the app type and no row of 3+ big stat cards is the main content.
- [x] Running total and counts are computed from the ledger rows, never hardcoded.

## 11. Open taste gaps

None. The owner answered the reference, copy and app-chrome decisions in the design brief for this walkthrough.

## 12. Out of scope

- No network, accounts, login, multi-user sync, currency switching, PDF export, supplier directory or editing an invoice after it is logged.
- No delete; a bill can be approved, held or reopened. Import is a pasted list, not a file upload.
- Data lives in memory and resets on reload; the Sync inbox action is a local demo wait.
