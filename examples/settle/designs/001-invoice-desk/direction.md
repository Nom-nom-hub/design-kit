# Direction: Settle invoice desk

> Design folder: designs/001-invoice-desk | Design: design.md | Tokens: tokens.css | Status: PASS | Date: 2026-12-29
> Surface: web app screen (`data-app-type="web-app"`) | Constitution checked: v3.0.0 (rules from `.designkit/memory/constitution.md`)
> Every choice here is concrete and exists as a token in `tokens.css`. No adjectives without a value.

## 1. Direction summary

**Named idea (B-001):** The app that turns a studio's invoice inbox into one ledger line per bill, with a single Approve click that stamps it and moves the running total.

The screen opens on the ledger, not on a summary: 5 invoices, 4 waiting, £2,940.40 to approve (`#desk-total`), with a lime "Approve invoice" button on each waiting row. Approving stamps the row (`stamp-thunk`, 220ms) and the total drops to £2,528.40 in the same click. Deep pine and mint carry the chrome; lime is spent only on Approve.

## 2. Color

| Token | Value | Used for | Contrast notes |
|-------|-------|----------|----------------|
| `--color-bg` | `#EDF2EE` | Page background | Mint (hue 132°, 16% saturation, 94% lightness), not cream. Ink on it 14.45:1, muted on it 5.11:1 (lowest text pair on the screen, the footer line). |
| `--color-surface` | `#FFFFFF` | Ledger, panels, inputs, tags, stamp face | Ink 16.37:1, soft 8.72:1, muted 5.79:1. |
| `--color-surface-soft` | `#F7FAF8` | Row hover, empty panel, outline hover | Ink 15.58:1, muted 5.51:1. |
| `--color-ink` | `#12231C` | Headings, supplier, amounts | 14.45:1 on page, 16.37:1 on white. |
| `--color-ink-soft` | `#3D4F47` | Running total, intro body, disabled text | 7.70:1 on page; 6.75:1 on hold grey. |
| `--color-ink-muted` | `#566A61` | Meta, due dates, status line, hints, placeholders | 5.11:1 on page, 5.79:1 on white, 5.51:1 on soft. |
| `--color-pine` | `#0E4A38` | Top bar, primary buttons, stamp, active filter, focus ring | White on pine 10.22:1; pine on white 10.22:1; pine on page 9.02:1; pine on lime 8.18:1. |
| `--color-pine-hover` / `--color-pine-active` | `#0B3B2C` / `#082E22` | Hover and pressed pine | White on hover 12.53:1; on-pine-soft on hover 9.13:1. |
| `--color-on-pine` | `#FFFFFF` | Top bar text, primary button text | 10.22:1 on pine. |
| `--color-on-pine-soft` | `#CFE0D7` | Studio line, avatar fill, spinner track, top bar border | 7.44:1 on pine; pine on it (avatar) 7.44:1. |
| `--color-lime` | `#D7F26B` | Approve invoice action, brand mark base, art ribbon | Ink on lime 13.10:1. |
| `--color-lime-hover` / `--color-lime-active` | `#C7E455` / `#B6D343` | Approve hover and pressed | Ink on hover 11.42:1; on pressed 9.66:1. |
| `--color-amber` | `#FFE08A` | To approve tag | Ink on amber 12.69:1. |
| `--color-hold` | `#DDE4E0` | On hold tag, disabled fill, skeleton, art shadow | Ink on hold 12.67:1; soft on hold 6.75:1. |
| `--color-success` | `#17633F` | Success lines | 7.26:1 on white, 6.41:1 on page. |
| `--color-crimson` | `#A3123A` | Error text, invalid borders, list banner border | 7.76:1 on white, 6.85:1 on page, 6.78:1 on the tint. |
| `--color-crimson-tint` | `#FBECEF` | Form error summary and list banner fill | Crimson on it 6.78:1. |
| `--color-line` / `--color-line-strong` | `#C9D4CE` / `#7C9288` | Hairlines and input borders | Line-strong on white 3.32:1, on soft 3.16:1 (non-text boundaries). |
| `--color-skeleton` / `--color-skeleton-shine` | `#DCE5E0` / `#F1F6F3` | Loading skeleton pulse | Decorative; aria-hidden. |
| `--color-focus` / `--color-focus-on-pine` | `#0E4A38` / `#D7F26B` | Focus ring on light / dark surfaces | Pine on white 10.22:1; lime on pine 8.18:1. |
| `--color-transparent` | `transparent` | Button default border so variants share one box | n/a |

Measured on the built screen in Chromium 161.0.8219.4 at 360px and 1440px: lowest text ratio **5.11:1** (`p` footer line, `#566A61` on `#EDF2EE`, 11px 400); 69 text nodes checked, 0 failures, plus 4 placeholders at 5.79:1 (muted on white). HSL checks: page `#EDF2EE` is hue 131°, saturation 17%, lightness 91% (cool mint, not in the cream range 25-70 hue with 6-100% saturation at 84-98% lightness paired with rust); lime `#D7F26B` is hue 72°; amber `#FFE08A` is hue 44°; no rust/terracotta accent exists.

## 3. Type

- Display family: `Bricolage Grotesque`, fallbacks: `"Arial Narrow", Arial, sans-serif`, source: self-hosted `fonts/bricolage-700.woff2` (@fontsource/bricolage-grotesque 6.0.2), weight 700.
- Body family: `Archivo`, fallbacks: `"Helvetica Neue", Arial, sans-serif`, source: self-hosted `fonts/archivo-{400,500,600}.woff2` (@fontsource/archivo 6.0.1), weights 400/500/600.
- Mono family: `DM Mono`, fallbacks: `"Courier New", monospace`, source: self-hosted `fonts/dm-mono-{400,500}.woff2` (@fontsource/dm-mono 6.0.0), weights 400/500.

| Token | Size | Line height | Tracking | Weight | Used for |
|-------|------|-------------|----------|--------|----------|
| `--text-2xs` | 11px | 1.2-1.5 | 0.06em | 500 | Status tags, credit, ledger foot, footer |
| `--text-xs` | 12px | 1.35-1.5 | 0 | 400/500/600 | Due dates, filter counts, avatar, textarea |
| `--text-sm` | 13px | 1.35-1.6 | 0 | 400/500/600 | Meta line, labels, hints, status line, errors, success |
| `--text-md` | 14px | 1.2-1.5 | 0 | 400/600 | Body, buttons, inputs, filters, intro body |
| `--text-lg` | 15px | 1.2-1.35 | 0 | 500/600 | Supplier name, amounts, running total |
| `--text-xl` | 18px | 1.2 | -0.01em | 700 | Panel headings ("One ledger line per bill", "Log an invoice") |
| `--text-2xl` | 22px | 1 | -0.01em | 700 | Wordmark "Settle" |
| `--text-3xl` | 30px | 1.2 | -0.01em | 700 | h1 "Invoice inbox" |

Loaded faces measured at both widths: Bricolage Grotesque 700 (5 nodes), Archivo 400/500/600 (34), DM Mono 400/500 (30). No Inter, no serif.

## 4. Spacing

| Token | Value | Used for |
|-------|-------|----------|
| `--space-1` | 4px | Tag padding block, field label gap, supplier/meta gap, amount/due gap |
| `--space-2` | 8px | Gaps between buttons, tags, rows, margin around controls |
| `--space-3` | 12px | Row padding inline, panel inner gaps, compact stacks |
| `--space-4` | 16px | Page gutter (phone), panel padding (phone), grid gaps, form field gaps |
| `--space-5` | 20px | Panel padding (640px+), workspace side padding (640px+), desk head bottom margin |
| `--space-6` | 24px | Page gutter (640px+), desk head top margin, workspace bottom padding |
| `--space-7` | 32px | Workspace bottom padding (640px+), footer bottom padding |

## 5. Radii, borders, shadows

| Token | Value | Used for |
|-------|-------|----------|
| `--radius-xs` | 4px | Tags, stamp, error banners, focusable status line |
| `--radius-sm` | 6px | Buttons, inputs, filters, search |
| `--radius-md` | 8px | Ledger rows, empty panel, skeleton rows |
| `--radius-lg` | 12px | Ledger panel, side panels, import summary |
| `--border-hair` | 1px | Card and row borders, input borders, dividers |
| `--border-2` | 2px | Stamp border, spinner ring, skip link border |
| `--border-3` | 3px | Error banner left rule |
| `--shadow-panel` | `0 1px 2px rgba(18,35,28,0.06), 0 10px 28px rgba(18,35,28,0.06)` | Ledger and side panels |
| `--shadow-stamp` | `0 1px 0 rgba(18,35,28,0.18)` | APPROVED stamp |
| `--stroke-thin` / `--stroke-regular` | 1.6 / 2.2 | Self-made SVG line and outline weights |

## 6. Motion

| Token | Value | Used for |
|-------|-------|----------|
| `--duration-fast` | 140ms | Hover, press and row border transitions |
| `--duration-med` | 220ms | Stamp thunk on Approve |
| `--duration-enter` | 320ms | Row rise on first load and on new rows |
| `--duration-spin` | 800ms | Sync spinner, only while `.is-loading` |
| `--duration-pulse` | 900ms | Skeleton pulse, only while loading |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Row rise, color transitions |
| `--ease-thunk` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Stamp scale and rotate |
| `--delay-step` | 40ms | Row rise stagger (`--row-order` × 40ms) |
| `--rise-offset` / `--press-shift` | 6px / 1px | Row start offset; button press |
| `--stamp-angle` / `--stamp-start-angle` / `--stamp-start-scale` | -5deg / -9deg / 1.35 | Stamp rest angle and thunk start |

- Keyframes defined: `row-rise`, `stamp-thunk`, `skeleton-pulse`, `spin`. At rest on load the verifier records `row-rise` on 5 rows (0.32s, staggered); `stamp-thunk` runs once on Approve; `skeleton-pulse` and `spin` run only in the loading state. No animation loops in the loaded state.
- Reduced motion (`prefers-reduced-motion: reduce`): `*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }`. Measured: 0 elements with motion.

## 7. Grid and breakpoints

- Workspace max width 1260px, centered; gutters 16px below 640px, 24px from 640px.
- Breakpoints (plain px, also used in media/container queries):
  - 360px (min phone): single column; top bar wraps with the studio line on its own row; filters wrap; rows stack status/amount, supplier/meta, actions; fields stack.
  - 640px: 24px gutters; top bar one row with the studio line inline; intro illustration sits beside its copy; Supplier/Invoice number form fields sit side by side and Invoice number/Amount sit in a two-column row; ledger panels get 20px padding; rows become 3-track ledger rows with actions below.
  - 900px: rows become one ledger line (status | who | amount | actions) at 44px controls; filters and search share one bar.
  - 1200px: from here the workspace is 1000px+ wide inside, so a container query places the ledger (1.7fr) and the side column (1fr) side by side; the intro panel stacks its illustration above the copy.
  - 1440px (wide check): workspace reaches its 1260px cap; ledger 786px, side 450px; rows 62px.
- The side-by-side layout uses `@container (min-width: 1000px)` on `.workspace` (not only a viewport query) so a zoomed or narrow layout collapses to one column instead of squeezing two columns; this is what keeps the 200% zoom check passing (layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen).

## 8. App chrome and working controls

- App type: web app screen (`data-app-type="web-app"`), no window chrome and no browser bar.
- Chrome (S-19, S-23): sticky deep-pine workspace top bar (min-height 60px at 640px+) with brand stamp mark, wordmark "Settle", studio line "Fieldnote Studio · December 2026", "Sync inbox" button and initials "MT". No marketing hero, no left rail, no marketing footer; the footer is one 11px demo line.
- Density targets (S-23): workspace body 13-15px (median 13px measured, labels/meta 11-12px), workspace headings 18px (h2) and 30px (h1), ledger rows 62px at 1440px and 164.2px stacked at 360px.
- Real task and first-viewport control (S-24): `button.btn--approve` "Approve invoice" in the first row; at 360px its box y is 534px (< 800px viewport), at 1440px all 19 controls of the first ledger rows and form sit in the first viewport.
- Working controls (S-21):

| Control selector | Label | Visible result |
|------------------|-------|----------------|
| `a.skip-link` | Skip to the invoice desk | Moves focus to `#main` (hash `#main`) |
| `button#sync-btn` | Sync inbox → Checking inbox… | 700ms busy, disabled button/filters/search, 3 skeleton rows, then `#desk-status` "Inbox checked at HH:MM — no new invoices. 5 in the desk." |
| `button[data-filter="all"]` | All | Shows all 5 rows; `aria-pressed=true` |
| `button[data-filter="to-approve"]` | To approve | Shows 4 rows; empty copy "Nothing waiting for approval." when emptied |
| `button[data-filter="on-hold"]` | On hold | 0 rows; designed empty state "No invoices on hold." with "Show all invoices" |
| `button[data-filter="approved"]` | Approved | 1 row (INV-1099); empty copy "No approved invoices yet." when emptied |
| `input#search` | Search supplier or invoice number | Filters rows by supplier, number or category; "copper" leaves INV-774; "zzz" shows "No invoices match “zzz”." |
| `[data-action="approve"]` ×4 | Approve invoice | Row tag Approved, APPROVED stamp (220ms thunk), actions → Reopen invoice, counts and total drop, status line updates |
| `[data-action="hold"]` ×4 | Put on hold | Row tag On hold, actions → Approve invoice + Return to inbox, total drops, status line updates |
| `[data-action="return"]` | Return to inbox | Row back to To approve, total rises, status line updates |
| `[data-action="reopen"]` | Reopen invoice | Row back to To approve, stamp removed, total rises, status line updates |
| `button#empty-action` | Show all invoices / Clear search | Restores all rows and focuses "All", or clears `#search` and focuses it |
| `button#add-submit` | Add to inbox → Saving… | Validate, save 450ms, add row at top, success "Added LF-330 from Larkspur Framing to the inbox.", form reset |
| `summary.import__summary` | Import a supplier list | Opens the import panel (`open` true) |
| `button#import-submit` | Import rows | Adds valid lines, banner for bad lines (focus banner), success line |

## 9. Layout by section

### 1. Top bar (P1)

- Desktop (>= 1000px container): 60px pine bar, inner max 1260px; brand mark 30px, wordmark 22px, hairline divider, studio line 11px mono inline, right side "Sync inbox" and 36px avatar.
- Phone (360px): bar wraps; brand and actions share row 1 (brand 30px + wordmark; Sync inbox + avatar), studio line is its own row 2. Sticks to the top.
- Ties to: CP-001, VR-001, VR-008, IX-008, IX-012.

### 2. Heading and running total (P1)

- Desktop: h1 30px "Invoice inbox" with the 15px total line under it, left; "Sample data" tag pushed to the right edge of the workspace, aligned to the baseline.
- Phone: h1 and total stack; the tag sits below the total on its own line.
- Ties to: CP-002, VR-002.

### 3. Ledger bar (P1)

- Desktop: four filter buttons (All, To approve, On hold, Approved with mono counts) on the left, search field (max 260px) on the right, one row with 16px gap.
- Phone: filters wrap into two rows; search is full width below them.
- Ties to: CP-003, IX-005, IX-006, ST-011.

### 4. Invoice ledger (P1)

- Desktop: white panel; status line under the bar; one row per bill, 62px high at 1440px: 100px status cell (tag + stamp), supplier 15px over meta 13px mono, amount 15px mono over a 12px due date, actions right. Empty state is a dashed soft panel with the 168px tray drawing, title, body and outline button.
- Phone: row becomes three stacked bands (tag + amount/due, supplier + meta, actions); 164.2px per row; buttons stay 44px and wrap if needed.
- Ties to: CP-004, CP-005, CP-010, CP-011, VR-003, VR-005, VR-006, VR-007, ST-001, ST-002, ST-003, ST-008, ST-012, ST-013, ST-014, IX-001, IX-002, IX-003, IX-004, IX-007.

### 5. Intro panel (P2)

- Desktop (side column): white panel, 196x118 self-made tray illustration above the 18px heading, 14px body and 11px mono credit.
- Phone / mid widths: illustration beside the copy from 640px, stacked at 360px.
- Ties to: CP-006, VR-004.

### 6. Log an invoice (P1)

- Desktop: side panel with heading, one-line hint, Supplier field, two-column row of Invoice number and Amount (£), Due date field, full-width pine "Add to inbox", success line. Errors appear under each field with a crimson-tinted summary above the button.
- Phone: one field per row, same order.
- Ties to: CP-007, CP-008, ST-004, ST-005, ST-006, ST-007, IX-009, IX-011.

### 7. Import a supplier list (P2)

- Desktop and phone: closed `<details>` panel with a 52px summary; open shows the hint, a 3-row mono textarea with two sample rows, full-width outline "Import rows", success line. Bad lines raise the list-level banner above the ledger.
- Ties to: CP-009, ST-009, ST-010, IX-010.

### 8. Footer (P2)

- Both widths: one 11px mono muted line inside the 1260px workspace: "Settle demo · sample data, resets on reload · Illustration and stamp mark: self-made SVG."
- Ties to: CP-012, VR-009.

## 10. Components and states

### Button — approve (lime)

| State | Background | Text | Border | Shadow | Transform |
|-------|------------|------|--------|--------|-----------|
| default | `var(--color-lime)` | `var(--color-ink)` | transparent | none | none |
| hover | `var(--color-lime-hover)` | ink | transparent | none | none |
| focus-visible | lime | ink | transparent | none | 3px pine outline, 2px offset |
| active | `var(--color-lime-active)` | ink | transparent | none | translateY(1px) |
| disabled | `var(--color-hold)` | `var(--color-ink-soft)` | `var(--color-line)` | none | none |
| loading | n/a: a row button never loads; Sync and Add show loading, see below | | | | |
| empty / error | n/a: row actions only exist on a row | | | | |

### Button — primary (pine), outline, top bar

| Variant | Default | Hover | Focus-visible | Active | Disabled | Loading |
|---------|---------|-------|---------------|--------|----------|---------|
| primary | pine fill, white text | pine-hover | 3px pine ring, 2px offset | pine-active, 1px down | hold fill, soft text, line border | label "Saving…", disabled |
| outline | white fill, pine text, line-strong border | surface-soft fill, pine border | 3px pine ring | hold fill | hold fill, soft text | n/a |
| top bar | transparent fill, white text, on-pine-soft border | pine-hover fill, white border | 3px lime ring | pine-active | pine-hover fill, white text (busy with spinner and "Checking inbox…") | spinner + label |

### Tag

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| to-approve | `var(--color-amber)` | ink | none | 24px high, 11px mono uppercase, 4px radius |
| on-hold | `var(--color-hold)` | ink | none | same box |
| approved | `var(--color-pine)` | white | none | covered by the APPROVED stamp |
| plain ("Sample data") | white | soft | line-strong hairline | same box |
| hover / focus | n/a: not interactive | | | |

### Invoice row

| State | Background | Border | Shadow | Notes |
|-------|------------|--------|--------|-------|
| default | white | line hairline | none | 8px radius, min-height 60px, 62px at 1440px |
| hover | surface-soft | line-strong | none | 140ms |
| focus-within | white | line | none | child control gets the 3px pine ring |
| active (pressed button) | row stays | line | none | button rests 1px down |
| disabled | n/a: rows are never disabled; buttons inside can be | | | |
| empty | dashed soft panel with tray drawing | line-strong dashed | none | see Empty state |
| loading | 3 skeleton rows, pulse 900ms | none | none | aria-hidden, list aria-busy |
| error | n/a: row data is local and validated before it becomes a row | | | |

### Input / search / filters

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| default | white | ink | line-strong hairline | 44px high, 6px radius, 14px Archivo; placeholder muted 5.79:1 |
| hover | white | ink | pine | |
| focus-visible | white | ink | pine + 3px pine outline, 2px offset | |
| active (filter pressed) | pine | white | pine | count in mono 12px |
| disabled | hold | soft | line | not-allowed cursor, only during Sync |
| invalid | white | ink | crimson + 1px inset crimson ring | field error text crimson below |
| loading / empty / error copy | n/a: an input has no list states | | | |

### Error banner (form summary + import list banner)

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| default / visible | `var(--color-crimson-tint)` | `var(--color-crimson)` | 3px crimson left rule, 4px radius | 13px medium, focusable and focused on import error |

### Empty state

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| visible | surface-soft | ink title 18px + soft body 14px | line-strong dashed | max 420px wide; 168px self-made tray drawing; outline button |

### Skeleton

| State | Background | Notes |
|-------|------------|-------|
| loading | `var(--color-skeleton)` pulsing to `var(--color-skeleton-shine)` at 55% opacity, 900ms alternate | 62px high, 8px radius, 3 rows, only while Sync runs |

## 11. Phone behavior (360px)

- Top bar: brand mark + "Settle" left; "Sync inbox" + "MT" right; "FIELDNOTE STUDIO · DECEMBER 2026" wraps to its own row under them. Sticky.
- Desk head: h1, total line, then the "Sample data" tag below at the left.
- Ledger bar: filters wrap to two rows of two ("All", "To approve", "On hold", "Approved"); search takes the full width (328px inner). Each is 44px high.
- Ledger rows: status tag and amount/due share the first band; supplier and meta the second; actions the third. Row height measured 164.2px. Buttons stay 44px high; "Approve invoice" + "Put on hold" fit side by side (available 272px).
- Empty state: dashed panel spans the ledger width; the tray drawing scales to 168px; the outline button is 44px high.
- Intro panel, form and import panels stack below the ledger; form fields are one per row; the import textarea is 88px minimum and resizable.
- Footer line wraps to two lines. No visible element is hidden at 360px.
- Tap targets: 24 controls, all at least 44px high; smallest is a filter at 59x44.

## 12. References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait (layout / type / color / motion) | Why it fits this product | Where it shows (token / layout / selector) |
|---|------------------------------------------|--------------------------------------------------|--------------------------|--------------------------------------------|
| 1 | Xero (https://www.xero.com) | Layout: one-line invoice ledger rows with the amount right-aligned beside a plain status label, and the running total kept next to the list. | A two-person studio scans bills by amount and status, not by dashboard cards; one ledger line per bill is how a paper invoice book already reads. | `.invoice` grid (status / who / right-aligned amount / actions), `#desk-total` computed from `to-approve` rows, rectangular status tags. |
| 2 | Wise (https://wise.com) | Color: deep forest green surfaces with a bright lime-green action on white, high contrast and direct. | A money tool should read "settled, not bank-blue"; lime lights the one action that matters without a second accent. | `--color-pine` top bar and strong buttons, `--color-lime` on `.btn--approve` only, white `--color-surface` panels on mint `--color-bg`. |
| 3 | Things 3 for Mac (https://culturedcode.com/things/) | Type and density: compact rows, one clear title per row, quiet body type and a single obvious action. | The inbox must stay readable at 5 to 50 invoices; density comes from rhythm and alignment, not tiny text or decoration. | 62px `.invoice` rows at 1440px, 15px supplier title over 13px mono meta, one lime action per row, no sidebar navigation. |

Not copied: no reference's colors, fonts, copy or screenshots are reused. The two illustrations and the brand stamp mark are self-made SVG for this demo.

## 13. Constitution check gate

| Rule | Requirement (short) | Result | Evidence |
|------|---------------------|--------|----------|
| C-001 | Real invoices on a ledger first | Pass | First screen is `#invoice-list` with 5 rows (4 To approve); each row has tag, amount and actions. |
| C-002 | No stat cards, charts or marketing | Pass | `statCardRows: []`, no charts, one h1 "Invoice inbox", footer is one demo line. |
| C-003 | Lime only on Approve | Pass | `--color-lime` used on `.btn--approve`, brand mark base and art ribbon only; Sync/Add use pine. |
| B-001 | Named idea sentence | Pass | Section 1: "The app that turns a studio's invoice inbox into one ledger line per bill, with a single Approve click that stamps it and moves the running total." |
| B-002 | Product does its job on screen | Pass | Working ledger + form in the first viewport; 19 controls in first viewport at 1440px, 9 at 360px, first "Approve invoice" at y=534. |
| B-003 | Review answers both bar questions with evidence | Pass | `review.md` section 2 names `#desk-total`, `[data-action="approve"]`, `.stamp`, `#sync-btn`, `#invoice-form`, `#import-error` with measured values. |
| B-004 | Two or more named real references | Pass | Section 12: Xero, Wise, Things 3 for Mac, each with borrowed trait, fit reason and where it shows. |
| B-005 | Copy pass | Pass | Copy table CP-001..CP-012; 0 lorem/filler/placeholder names/vague labels; labels name the action; totals computed. |
| A-001 | Contrast 4.5:1 / 3:1 | Pass | Lowest 5.11:1 (footer), 0 failures of 69 text nodes + 4 placeholders; table in section 2. |
| A-002 | No sideways scroll 360 / 1440 | Pass | `scrollWidth` 360 vs 360 and 1440 vs 1440. |
| A-003 | Tap targets 44x44 at 360 | Pass | 0 failures of 24; smallest 59x44 (filter button). |
| A-004 | 200% zoom readable | Pass | Layout 720, `scrollWidth` 1440, 0 clipped, 0 off-screen. |
| A-005 | Visible focus | Pass | 3px outline, 2px offset (`--focus-width`, `--focus-offset`); lime on pine; focus moves to Reopen invoice after Approve. |
| A-006 | One h1, landmarks, names | Pass | One h1, two h2, header/main/footer = 1/1/1, 0 unnamed controls at both widths. |
| A-007 | Reduced motion | Pass | 0 elements with motion under `prefers-reduced-motion: reduce`. |
| A-008 | Empty and error states, loading/disabled | Pass | Empty (on hold, no match), loading (Sync), error (form, duplicate, import), disabled (Sync, Saving), success all reached in Chromium. |
| S-01 | No purple/blue gradient hero | Pass | `gradients: 0`, `background-image` none on every element. |
| S-02 | No three icon cards in a row | Pass | `threeItemRows: 0`. |
| S-03 | No fake stat cards | Pass | `bigNumbers: 0`; the running total is one 15px text line computed from rows, marked Sample data. |
| S-04 | No emoji | Pass | `emojiCount: 0`. |
| S-05 | No centered everything | Pass | `align`: 18 blocks, 0 centered, 13 start + 5 controls. |
| S-06 | No glass blur | Pass | `backdropBlur: 0`. |
| S-07 | Not Inter only | Pass | Bricolage Grotesque + Archivo + DM Mono loaded. |
| S-08 | No gradient wordmark | Pass | Wordmark is white Bricolage on pine; brand mark is solid lime/white SVG, 0 SVG gradients. |
| S-09 | No filler copy | Pass | `fillerHits: 0`. |
| S-10 | No stock hero art | Pass | `images: 0`; both illustrations are self-made SVG with titles and credits. |
| S-11 | No default Tailwind palette | Pass | `defaultPaletteHits: []`. |
| S-12 | No pill eyebrow | Pass | `pillCount: 0`; tags and buttons use 4-8px radii. |
| S-13 | No cream + rust default | Pass | `warmDefault.hit: false`; page `#EDF2EE` is cool mint, accent is lime/pine. |
| S-14 | No oversized serif hero without anchor | Pass | h1 is 30px Bricolage 700, not serif; first viewport has ledger controls. |
| S-15 | Product working on screen | Pass | The app itself: ledger, approve/hold/reopen, form and import all work in Chromium. |
| S-16 | Not words and rules only | Pass | 1 illustration 196x118, 1 keyframe at load with 5 animated rows, 21 product controls in main. |
| S-17 | No 1-2-3 how-it-works proof | Pass | `numberedProof: 0`; no ordered list. |
| S-18 | No two pricing cards | Pass | `twoPriceCards: 0`. |
| S-19 | No fake or decorative chrome | Pass | `appType: web-app`, `fakeChrome: []`; no title bar, window controls, browser bar or device status bar. |
| S-20 | No row of big stat cards | Pass | `statCardRows: 0`; filters and ledger are the main content. |
| S-21 | No dead controls | Pass | 19 controls swept one by one (reload before each), 19 changed visible state, 0 dead. |
| S-22 | Lists, tables, forms have states | Pass | Ledger: empty (on hold, no match), loading (Sync), error (import banner); form: error, duplicate, saving/disabled, success. Sync error and first-load loading are n/a with reasons (ST-013, ST-014). |
| S-23 | App chrome and density fit the type | Pass | Sticky pine workspace top bar, no marketing hero/footer/left rail; h1 30, h2 18, median body 13px, rows 62px at 1440. |
| S-24 | Not a static mock | Pass | First-viewport control "Approve invoice" at 360 y=534 changes row to Approved and total from £2,940.40 to £2,528.40; every visible control works. |

### Violations

None.

## 14. Token map

106 tokens in `tokens.css`, all 106 used, none undefined, none unused. 0 raw hex, rgb() or hsl() values outside `tokens.css`; 0 raw px/rem values outside media queries, tokens and 0.

| Token | Used by |
|-------|---------|
| `--color-bg` | body |
| `--color-surface` | .btn; .btn--outline; .tag--plain; +8 more |
| `--color-surface-soft` | .btn--outline:hover; .invoice:hover; .empty |
| `--color-ink` | body; .btn; .btn--approve; +15 more |
| `--color-ink-soft` | .btn--primary:disabled; .btn--outline:disabled; .desk-head__total; +6 more |
| `--color-ink-muted` | .search__input::placeholder; .desk-status; .invoice__meta; +6 more |
| `--color-pine` | .skip-link; .topbar; .brand-mark__check; +17 more |
| `--color-pine-hover` | .btn--primary:hover; .btn--topbar:hover; .btn--topbar:disabled |
| `--color-pine-active` | .btn--primary:active; .btn--topbar:active |
| `--color-on-pine` | .skip-link; .topbar; .brand-mark__handle; +9 more |
| `--color-on-pine-soft` | .topbar__divider; .topbar__org; .avatar; +3 more |
| `--color-lime` | .brand-mark__base; .btn--approve; .art-tray-line; +1 more |
| `--color-lime-hover` | .btn--approve:hover |
| `--color-lime-active` | .btn--approve:active |
| `--color-amber` | .tag--to-approve |
| `--color-hold` | .btn--primary:disabled; .btn--outline:active; .btn--outline:disabled; +4 more |
| `--color-success` | .form-success |
| `--color-crimson` | .list-error; .field__input[aria-invalid="true"]; .field__error; +1 more |
| `--color-crimson-tint` | .list-error; .form-error |
| `--color-line` | .btn--primary:disabled; .btn--outline:disabled; .ledger; +6 more |
| `--color-line-strong` | .btn--outline; .tag--plain; .search__input; +4 more |
| `--color-skeleton` | .skeleton__row; keyframes skeleton-pulse / from |
| `--color-skeleton-shine` | keyframes skeleton-pulse / to |
| `--color-focus` | :focus-visible; .workspace:focus-visible; .search__input:focus-visible; +2 more |
| `--color-focus-on-pine` | .skip-link; .btn--topbar:focus-visible |
| `--color-transparent` | .btn |
| `--font-display` | .wordmark; .desk-head h1; .stamp; +2 more |
| `--font-body` | body; .btn; .filter; +2 more |
| `--font-mono` | .topbar__org; .tag; .filter__count; +6 more |
| `--text-2xs` | .topbar__org; .tag; .stamp; +3 more |
| `--text-xs` | .avatar; .filter__count; .invoice__amount-due; +1 more |
| `--text-sm` | .desk-status; .list-error; .invoice__meta; +5 more |
| `--text-md` | body; .skip-link; .btn; +6 more |
| `--text-lg` | .desk-head__total; .invoice__supplier; .invoice__amount-value |
| `--text-xl` | .empty__title; .panel h2 |
| `--text-2xl` | .wordmark |
| `--text-3xl` | .desk-head h1 |
| `--weight-regular` | body; .invoice__meta; .invoice__amount-due |
| `--weight-medium` | .topbar__org; .desk-head__total; .tag; +5 more |
| `--weight-semibold` | .skip-link; .avatar; .btn; +5 more |
| `--weight-bold` | .wordmark; .desk-head h1; .stamp; +2 more |
| `--leading-none` | .wordmark; .avatar; .tag; +1 more |
| `--leading-tight` | .btn; .desk-head h1; .filter; +5 more |
| `--leading-snug` | .desk-head__total; .desk-status; .invoice__supplier; +3 more |
| `--leading-normal` | body; .topbar__org; .search__input; +10 more |
| `--leading-relaxed` | .import__text |
| `--tracking-tight` | .wordmark; .desk-head h1; .empty__title; +1 more |
| `--tracking-wide` | .topbar__org; .avatar; .tag; +3 more |
| `--tracking-wider` | .stamp |
| `--space-1` | .desk-head__total; .invoice__who; .invoice__amount; +4 more |
| `--space-2` | .skip-link; .topbar__inner; .topbar__brand; +23 more |
| `--space-3` | .btn--approve; .btn--topbar; .ledger__bar; +14 more |
| `--space-4` | .skip-link; .topbar__inner; .btn; +11 more |
| `--space-5` | .topbar__divider; .desk-head; @640 .panel; +2 more |
| `--space-6` | .workspace; .desk-head; .empty |
| `--space-7` | .app-foot; @640 .workspace; @640 .desk-head |
| `--radius-xs` | .tag; .desk-status; .list-error; +3 more |
| `--radius-sm` | .skip-link; .btn; .filter; +2 more |
| `--radius-md` | .invoice; .skeleton__row; .empty |
| `--radius-lg` | .ledger; .panel; .import__summary |
| `--border-hair` | .topbar__divider; .btn; .tag--plain; +8 more |
| `--border-2` | .skip-link; .spinner; .stamp |
| `--border-3` | .list-error; .form-error |
| `--stroke-thin` | .art-line; .art-tray-line; .art-ribbon |
| `--stroke-regular` | .brand-mark__handle; .brand-mark__check; .art-paper; +4 more |
| `--shadow-panel` | .ledger; .panel |
| `--shadow-stamp` | .stamp |
| `--duration-fast` | .btn; .filter; .invoice |
| `--duration-med` | .invoice--stamp .stamp |
| `--duration-enter` | .invoice--enter |
| `--duration-spin` | .spinner |
| `--duration-pulse` | .skeleton__row; .skeleton__row:nth-child(2); .skeleton__row:nth-child(3) |
| `--ease-out` | .btn; .filter; .invoice; +1 more |
| `--ease-thunk` | .invoice--stamp .stamp |
| `--delay-step` | .invoice--enter |
| `--rise-offset` | keyframes row-rise / from |
| `--press-shift` | .btn:active |
| `--stamp-angle` | .stamp; keyframes stamp-thunk / to |
| `--stamp-start-angle` | keyframes stamp-thunk / from |
| `--stamp-start-scale` | keyframes stamp-thunk / from |
| `--shimmer-opacity` | keyframes skeleton-pulse / to |
| `--topbar-height` | .topbar__inner |
| `--workspace-max` | .topbar__inner; .workspace; .app-foot |
| `--gutter` | @640 .topbar__inner; @640 .workspace; @640 .app-foot |
| `--gutter-small` | .topbar__inner; .workspace; .app-foot |
| `--gap-grid` | .desk-grid |
| `--col-status` | @640 .invoice; @900 .invoice |
| `--col-amount` | @640 .invoice; @900 .invoice |
| `--search-max` | @900 .search |
| `--tap-min` | .skip-link; .btn; .filter; +2 more |
| `--summary-height` | .import__summary |
| `--row-min-height` | .invoice |
| `--brand-mark` | .brand-mark |
| `--avatar-size` | .avatar |
| `--spinner-size` | .spinner |
| `--tag-height` | .tag |
| `--textarea-min` | .import__text |
| `--art-intro-width` | .intro-art |
| `--art-empty-width` | .empty__art |
| `--empty-max` | .empty |
| `--skeleton-row-height` | .skeleton__row |
| `--skip-offset` | .skip-link |
| `--focus-width` | :focus-visible; .workspace:focus-visible; .search__input:focus-visible; +2 more |
| `--focus-offset` | :focus-visible; .workspace:focus-visible; .search__input:focus-visible; +2 more |
| `--z-topbar` | .topbar |
| `--z-skip` | .skip-link |
