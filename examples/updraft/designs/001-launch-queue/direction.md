# Direction: Updraft launch queue

> Design folder: designs/001-launch-queue | Status: implemented and reviewed | Date: 2026-12-29
> Surface: desktop app window (`data-app-type="desktop-app"`)
> Inputs: design.md, constitution v3.0.0. Output: this file + `tokens.css`.
> The app takes every color, font, size, space, radius, border, shadow, duration and layout value from `tokens.css`. No raw hex, rgb(), hsl() or px font sizes in `styles.css`.

## 1. Direction summary

**Named idea (B-001):** The desktop app that puts the gliding club's launch queue on colour-coded paper flight strips and moves each strip across four bays with one click.

The whole screen is the queue: a real desktop window (title bar, menu bar, toolbar, status bar) sitting on a dark slate desk, with four bays — Waiting (white strips), Grid (butter), Airborne (sky) and Landed (mint). Every strip carries its time, strip id, launch tag, callsign, glider, pilot, flight kind and one navy action button; clicking it moves the strip one bay forward, changes its paper colour, updates the counts and status bar, and moves focus to the new action. 115 tokens, all used; measured in Chromium 161.0.8219.4 (see `measurements.json` and `review.md`).

## 2. Color

| Token | Value | Used for | Contrast notes |
|-------|-------|----------|----------------|
| `--color-desk` | `#1B2632` | Dark slate desk behind the window | Buttons on desk use butter with ink (13.82:1); desk notes use white on navy 11.23:1 |
| `--color-window` | `#F5F7F9` | App window surface | Ink 16.37:1; muted ink 6.81:1 |
| `--color-chrome` | `#E2E8EE` | Title bar, menu bar, disabled fill, status bar | Ink 14.24:1; muted ink 5.92:1 |
| `--color-chrome-deep` | `#D3DCE5` | Hover on window and menu buttons; pressed outline buttons | With ink 12.1:1 |
| `--color-surface` / `--color-surface-soft` | `#FFFFFF` / `#EEF2F5` | Menus, inputs, empty panels / menu hover, bay empty panel | Ink 17.58:1 / 15.61:1; muted ink 7.31:1 / 6.50:1 |
| `--color-ink` / `--color-ink-soft` / `--color-ink-muted` | `#111A22` / `#2C3D4D` / `#47586A` | Text / glider name on strips / meta, labels, placeholders | On white 17.58 / 11.16 / 7.31; muted on mint 5.55 (lowest on screen) |
| `--color-navy` / `--color-navy-hover` / `--color-navy-active` | `#173D5F` / `#102C46` / `#0B2135` | Primary actions, selected filters, desk notes | White on navy 11.23 / 14.28 / 16.37; on-navy-soft 8.55 |
| `--color-butter` / `--color-butter-deep` | `#FFE28C` / `#F2CE6E` | Grid strips, sun and canopy in the art, desk-note button / its hover | Ink 13.82 / 11.58; muted ink on butter 5.75 |
| `--color-sky` / `--color-mint` | `#C6E6F2` / `#C4E9D2` | Airborne strips and back hill / Landed strips and front hill | Ink 13.39 / 13.34; muted ink on sky 5.57, on mint 5.55 |
| `--color-strip-waiting` | `#FFFFFF` | Waiting strips, board-empty tickets | Ink 17.58 |
| `--color-strip-edge`, `--color-rail-waiting/grid/airborne/landed` | `#7C8D9C`, `#8FA3B5`, `#C58B00`, `#2D7F9C`, `#2E7D5B` | Strip edges and the 4px bay rails | Non-text UI marks; rail colours match the strip paper |
| `--color-crimson` / `--color-crimson-tint` | `#A3123A` / `#FBECEF` | Error text, invalid field border, error summary fill | On white 7.76; on tint 6.78; invalid placeholder uses crimson on tint |
| `--color-skeleton` / `--color-skeleton-deep` | `#DCE3EA` / `#CBD5DE` | Loading skeleton fill and its pulse end colour | Non-text; only while Syncing |
| `--color-dot-min/max/close` | `#2F8A6B`, `#C58B00`, `#B3203F` | Window control dots (decorative, each inside a labelled 44px button) | Non-text |
| `--color-focus` / `--color-focus-on-desk` | `#173D5F` / `#FFE28C` | 3px focus ring on light surfaces / on the dark desk notes and skip link | 9.10 on chrome, 11.23 on white, 12.05 on desk |
| `--color-backdrop` | `rgba(10, 16, 22, 0.62)` | About dialog backdrop | Modal scrim; dialog sits on white |

Measured WCAG 2.1 ratios in the built screen (Chromium, 360 and 1440): lowest text pair **5.55:1** (`span.strip__id` `#47586A` on `#C4E9D2`, 13px 500). 78 text nodes checked at 360 and 79 at 1440 with **0 failures**, plus 4 placeholders (lowest placeholder is `#47586A` on white 7.31:1). Other pairs: ink/window 16.37, ink/white 17.58, ink/butter 13.82, ink/sky 13.39, ink/mint 13.34, ink-soft/white 11.16, muted ink/window 6.81, muted ink/chrome 5.92, muted ink/white 7.31, muted ink/soft 6.50, muted ink/butter 5.75, muted ink/sky 5.57, white/navy 11.23, white/navy-hover 14.28, on-navy-soft/navy 8.55, crimson/white 7.76, crimson/tint 6.78, ink/butter-deep 11.58, butter/desk 12.05, ink/chrome 14.24.

HSL checks for `S-13`: desk `#1B2632` hue 210°, saturation 30%, lightness 15%; window `#F5F7F9` hue 210°, saturation 29%, lightness 97% (cool, hue outside the cream 25-70 range); butter `#FFE28C` hue 47°, saturation 100%, lightness 78% is a strip paper and art fill, not a page surface; none of the accent colours sits in the rust range hue 4-32 with saturation 40-90% and lightness 26-58% (crimson `#A3123A` is hue 340°, `#C58B00` is hue 42°, `#B3203F` is hue 352°). No gradient exists anywhere in the CSS.

## 3. Type

- Display family: `Barlow Condensed`, fallbacks: `"Arial Narrow", Arial, sans-serif`, source: self-hosted `fonts/barlow-condensed-600.woff2` and `fonts/barlow-condensed-700.woff2` (`@fontsource/barlow-condensed` 6.0.1), weights: 600 and 700.
- Body family: `IBM Plex Sans`, fallbacks: `"Helvetica Neue", Arial, sans-serif`, source: self-hosted `fonts/ibm-plex-sans-400.woff2` and `fonts/ibm-plex-sans-600.woff2` (`@fontsource/ibm-plex-sans` 6.0.1), weights: 400 and 600.
- Mono family: `JetBrains Mono`, fallbacks: `"Courier New", monospace`, source: self-hosted `fonts/jetbrains-mono-500.woff2` (`@fontsource/jetbrains-mono` 6.0.1), weights: 500.

| Token | Size | Line height | Tracking | Weight | Used for |
|-------|------|-------------|----------|--------|----------|
| `--text-2xs` | 11px | 1 (or 1.25) | 0.08em | 500 | Strip launch tag, titlebar org, status bar, About meta |
| `--text-xs` | 12px | 1 / 1.25 | 0 / 0.08em | 500 / 400 | View filter buttons, "Sample data" tag, field labels and errors, form summary |
| `--text-sm` | 13px | 1.25 / 1.4 | 0 | 400 / 500 / 600 | Body, pilot lines, buttons, inputs, hints, sub line, strip meta and ids, menu items, field errors |
| `--text-md` | 14px | 1.4 / 1.5 | 0 | 400 / 600 | Skip link, About dialog body copy |
| `--text-xl` | 18px | 1.1 | 0.04em | 700 | Form heading "Log a launch", bay empty title |
| `--text-2xl` | 20px | 1.1 | 0.04em | 700 | Wordmark, bay titles, strip callsigns, board-empty title, desk-note title |
| `--text-3xl` | 24px | 1 | 0.04em | 700 | h1 at 360px, About title |
| `--text-4xl` | 30px | 1 | 0.04em | 700 | h1 at 640px and wider |

h1 is 24px at 360 and 30px at 1440, in Barlow Condensed (sans-serif); no serif anywhere, no Inter. Display roles are uppercase with 0.04em tracking; labels and tags use 0.08em. Workspace body text is 13px (median measured 13px; sizes in use 11, 12, 13px), workspace headings 18-20px, h1 24/30px: inside the `S-23` app-density targets. Line heights: 1 display, 1.1 headings, 1.25 snug, 1.4 body, 1.5 dialog copy. Weights: 400 regular, 600 semibold, 700 bold.

## 4. Spacing

| Token | Value | Used for |
|-------|-------|----------|
| `--space-1` | 4px | Label/input gap, menu padding, strip internal gaps, small margins |
| `--space-1-5` | 6px | Button icon gap, strip meta gaps, strip action top margin |
| `--space-2` | 8px | Toolbar gaps, titlebar gaps, form row gaps, bay head gap, desk gap, window controls gap |
| `--space-2-5` | 10px | Strip stack gap, strip and form padding |
| `--space-3` | 12px | Window section padding, bay grid gap, workspace gap, menu item padding, desk-note gap |
| `--space-4` | 16px | Workspace bottom padding, desk padding, empty panel padding, cards padding |
| `--space-5` | 20px | Desk note padding, About body padding, dialog side inset |
| `--space-6` | 24px | Board-empty vertical padding |

4px base; controls are 44px high; sections inside the window are separated by 8-12px, never landing-page gaps.

## 5. Radii, borders, shadows

| Token | Value | Used for |
|-------|-------|----------|
| `--radius-xs` | 3px | Launch tag, count chip, "Sample data" tag |
| `--radius-sm` | 4px | Menu items, view buttons, error summary, window control hover |
| `--radius-md` | 6px | Buttons, inputs, strips, menus, empty panels, window control hover radius |
| `--radius-lg` | 8px | Form panel, board-empty panel |
| `--radius-window` | 10px | App window, desk notes, dialog |
| `--radius-round` | 50% | Window control dots and spinner |
| `--border-hair` | 1px | All resting borders and rules |
| `--border-2` | 2px | Skip link border, dotted strip perforation, icons, spinner, SVG art strokes, divider rule |
| `--focus-width` / `--focus-offset` | 3px / 2px | Focus ring on every control (inset on window controls) |
| `--shadow-window` | `0 28px 70px rgba(6, 11, 17, 0.55)` | App window on the desk |
| `--shadow-strip` | `0 1px 0 rgba(17, 26, 34, 0.18), 0 4px 10px rgba(17, 26, 34, 0.10)` | Paper strips |
| `--shadow-panel` | `0 1px 2px rgba(17, 26, 34, 0.06)` | Log a launch panel |
| `--shadow-menu` | `0 10px 24px rgba(6, 11, 17, 0.28)` | Dropdown menus |
| `--shadow-dialog` | `0 24px 60px rgba(6, 11, 17, 0.45)` | About dialog |
| `--shadow-desk-note` | `0 18px 44px rgba(6, 11, 17, 0.45)` | Minimized and closed desk notes |

## 6. Motion

| Token | Value | Used for |
|-------|-------|----------|
| `--duration-fast` | 140ms | Button, view-button and strip-action hover/active colour changes |
| `--duration-mid` | 220ms | Strip enter/stamp on moves and new flights; About dialog open |
| `--duration-slow` | 320ms | Window rise on load |
| `--duration-sync` | 700ms | Skeleton pulse and spinner, only while Syncing |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.3, 1)` | Window rise, dialog open, colour transitions |
| `--ease-stamp` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Strip slide/stamp on move or new flight |

- Reduced motion (`prefers-reduced-motion: reduce`): `*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }`. Measured: 0 elements with motion under reduce.
- No infinite animation runs on load: the window (320ms) and the five strips (220ms entrance) finish; the spinner and skeleton pulse exist only while Syncing; the dialog animation only when the dialog opens.

## 7. Grid and breakpoints

- Container: the app window is `width: 100%`, `max-width: 1180px`, centred on the desk with vertical auto margins. Desk padding: 8px at 360, 24px at 640px+. Workspace content padding 16px; 12px strip/bay gap.
- Breakpoints: **360px** (base, min phone / narrow window: titlebar short title, four bays stacked, form two columns, toolbar three rows); **640px** (desk padding 24px, full title "— Saturday launch queue", h1 30px); **900px** (organisation line in the titlebar, toolbar actions pushed right); **1200px** and **1440px** (no further change: the window reaches its 1180px max and the four bays sit side by side).
- The bay grid is `repeat(auto-fit, minmax(228px, 1fr))`, so it needs no media query to reflow: 4 columns when the content is at least 948px wide (1132px at 1440), 2 columns at the 720px layout width used by the 200% zoom check, 1 column at 360px.
- Alignment: every heading, paragraph, label and strip text is left-aligned; only the two designed empty panels centre their copy and illustration (align measured: 23 start / 2 centre of 25 blocks at 360; 24 / 2 of 26 at 1440).

## 8. App chrome and working controls

- **App type:** desktop app window (`data-app-type="desktop-app"`), one window on a dark slate desk. No website left rail, no marketing hero, no marketing footer, no fake browser bar, no fake device status bar.
- **Chrome (`S-19`, `S-23`):** `<header class="titlebar" data-titlebar>` 48px (`--titlebar-h`) with self-made glider mark (26px), wordmark, document title, organisation line and `<div data-window-controls>` with three 44×44 buttons (Minimize window, Maximize window, Close window). Menu bar `role="menubar" data-menubar` 44px with File, Edit, View, Help and real dropdown menus. Toolbar with search, view filters and actions. `<footer class="statusbar">` 44px with demo line, live message and filed counter. Titlebar top corners and statusbar bottom corners follow the window radius.
- **Density targets (`S-23`):** workspace body **13px** (measured median 13px; browser sizes in use 11, 12, 13px); workspace headings **18-20px** (form h2 18, bay h2 20, callsign h3 20, empty h3 18); h1 **24px at 360 / 30px at 1440**; every button, input, select and menu item **44px** high; strips are **136-150px** paper cards, not table rows (verifier row count 0; no table exists). No hero or gap over 24px inside the workspace.
- **Real task and first-viewport control (`S-24`):** moving `G-CKZ · ASK 21` from Waiting to Grid. At 360×800 its action button "Move to grid" sits at **y=784**, 44px high, inside the first viewport; clicking it moves the strip, turns it butter, updates counts (Waiting 1, Grid 2), status "G-CKZ moved to Grid." and focus to its "Launch" button. At 1440 the first viewport carries all four bays and 12 controls in main.
- **Working controls (`S-21`):** every visible control changes state when used; 23 controls at load plus 10 enabled menu items were each clicked once after a fresh reload with 0 dead (Undo last move is intentionally `aria-disabled="true"` until the first move).

| Control (selector) | Label | Visible result |
|--------------------|-------|----------------|
| `#win-min` | Minimize window | Window hides, mini bar "Updraft — Launch queue (minimized)" shows, focus on "Restore window" |
| `#win-max` | Maximize window / Restore window size | Window fills desk; aria-pressed and label toggle; status "Window maximized to the desk." / "Window restored to windowed size." |
| `#win-close` | Close window | Window hides, closed panel "Window closed." shows, focus on "Reopen Updraft" |
| `#restore-min-btn` | Restore window | Window returns, focus on Minimize window |
| `#reopen-btn` | Reopen Updraft | Window returns, focus on Close window |
| `[data-menu-btn]` ×4 | File, Edit, View, Help | Dropdown opens (aria-expanded true, one at a time); Esc, outside click or a second click closes |
| `#menu-file [data-cmd="log-flight"]` | Log a flight | Menu closes, focus on `#pilot`, status "Log a flight: enter the pilot's name." |
| `#menu-file [data-cmd="sync"]` | Sync tower log | Runs the sync loading state and success message |
| `#menu-file [data-cmd="close-window"]` | Close window | Same as `#win-close` |
| `#undo-menu-item` | Undo last move | Restores previous board snapshot, names the strip and bay in status, focuses the restored strip's action; aria-disabled before any move |
| `#menu-edit [data-cmd="clear-search"]` | Clear search and filter | Search empty, filter All bays, all bays show, focus search, status "Search cleared. Showing all bays." |
| `#menu-view [data-view]` ×5 | Show all bays / Waiting only / Grid only / Airborne only / Landed only | View filter changes; toolbar button pressed and check mark follow; status; focus on toolbar filter button |
| `#menu-help [data-cmd="about"]` | About Updraft | Modal dialog opens, focus on "Close about window" |
| `#about-close` | Close about window | Dialog closes, focus returns to Help |
| `#search` | Find pilot, glider or strip (input) | Strips filter live across bays; counts and status follow; no match shows board empty |
| `.view-btn` ×5 | All bays, Waiting, Grid, Airborne, Landed | Only that bay shows (or all four); aria-pressed; status "Showing … bay only." / "Showing all bays." |
| `#log-flight-btn` | Log a flight | Focus to `#pilot`, status "Log a flight: enter the pilot's name." |
| `#sync-btn` | Sync tower log / Syncing… | Disabled + spinner + 12 skeleton strips + aria-busy for 720ms, then 5 strips, focus back on Sync, status "Tower log synced — no new flights. 5 strips on the board." |
| `#reset-btn` | Reset demo | Five sample strips, search/filter/history/filed reset, status "Demo reset — 5 strips back on the board." |
| `#launch-submit` | Add to waiting / Adding… | Invalid: summary + field errors + focus first invalid. Valid: disabled 420ms; ST-016 joins Waiting, form clears, focus Pilot name, status "Added G-NEW · ASK 21 to Waiting." |
| Strip `[data-action="advance"]` | Move to grid / Launch / Land / File strip | Strip moves one bay or files; paper colour changes; counts, sub, strip count and status update; focus to new action (or Landed heading) |
| Bay empty buttons `[data-empty-cmd]` | Show Waiting bay / Show Airborne bay / Log a flight / Clear search | Sets the matching filter and focus, focuses Pilot name, or clears the search |
| `#clear-search-btn` | Clear search | Search clears, bays return, focus search, status "Search cleared." |
| `.skip-link` | Skip to the launch queue | Focus moves to `#main`, hash `#main` |
| Form fields `#pilot`, `#reg`, `#glider`, `#launch-type`, `#launch-time` | Pilot name, Glider registration, Glider type, Launch type, Time | Values drive validation and the added strip; typing clears that field's error; registration upper-cased |

## 9. Layout by section

### 1. Window title bar and menu bar (P1)

- Desktop (>= 900px): 48px chrome title bar: glider mark + "UPDRAFT — Saturday launch queue" + "KINROSS GLIDING CLUB" on the left, three 44px dot controls on the right. 44px menu bar below: File, Edit, View, Help aligned left; dropdowns 208px wide below their button (Help right-aligned so it never leaves the window).
- Phone (360px): title bar keeps the mark, wordmark, short title "— Launch queue" and the three 44px controls; organisation line hidden; menu bar wraps to two lines if needed; dropdowns open inside the window width.
- Ties to: CP-001, VR-001, IX-001..IX-009, ST-013..ST-016.

### 2. Toolbar (P1)

- Desktop: one row: search field (grows, min 208px), five view buttons, then Log a flight (navy), Sync tower log, Reset demo pushed right.
- Phone: three rows: search, view buttons, actions; all 44px high.
- Ties to: CP-002, IX-010..IX-014, ST-003, ST-010, ST-011.

### 3. Workspace head and Log a launch form (P1)

- Desktop: h1 "Today's launch queue" 30px with "SAMPLE DATA" tag on the same row, sub line below. White form panel below: heading + hint on the first line, then one row of five fields and the navy "Add to waiting" button aligned to the field inputs.
- Phone: h1 24px, tag may wrap under it; form fields two per row (130px min), then Time + submit on the last row.
- Ties to: CP-003, CP-004, VR-005, IX-018, IX-019, ST-006..ST-009.

### 4. Four strip bays (P1)

- Desktop: four equal columns (auto-fit, min 228px) with 12px gaps: bay heading 20px + count chip + 4px colour rail; strips stacked with 10px gaps. Empty bay shows its designed panel (Airborne on load: 168×105 glider art, heading, body, button). Board-level search empty replaces the bays with a centred panel (168px art, title, body, Clear search).
- Phone: bays stack in order Waiting, Grid, Airborne, Landed; strips full width; first strip action at y=784.
- Ties to: CP-005, CP-006, VR-002..VR-004, IX-015..IX-017, ST-001..ST-005.

### 5. Status bar (P2)

- Desktop: one 44px chrome row: demo line left, live message centre, "Filed today" right, 11px mono.
- Phone: wraps into two or three short lines; message and filed counter stay readable; wraps under 360px without overflow.
- Ties to: CP-007, VR-008, ST-011.

### 6. Minimized, closed and About states (P2)

- Desktop: navy desk note (max 1180px) replaces the window when minimized or closed, with a butter button and light text. About dialog 448px max, centred, backdrop scrim.
- Phone: desk note stacks its copy and button; dialog uses the viewport width minus 20px.
- Ties to: CP-008, CP-009, VR-009, VR-010, ST-013..ST-016.

## 10. Components and states

### Button (`.btn`, `.btn--primary`, `.strip__action`, `.btn--desk`)

| State | Background | Text | Border | Shadow | Transform |
|-------|------------|------|--------|--------|-----------|
| default | `var(--color-surface)` / primary `var(--color-navy)` / desk `var(--color-butter)` | ink / on-navy / ink | line-strong / navy / butter | none | none |
| hover | surface-soft / navy-hover / butter-deep | ink / on-navy / ink | navy / navy-hover / butter-deep | none | none |
| focus-visible | same | same | same | none | outline 3px focus (butter on desk) offset 2px |
| active | chrome-deep / navy-active / butter-deep | ink / on-navy / ink | navy-active | none | none |
| disabled | chrome | ink-muted | line-strong | none | cursor not-allowed |
| loading | primary disabled with "Adding…" / "Syncing…" label and spinner on Sync | ink-muted / on-navy | line-strong / navy | none | none |
| empty / error | n/a: buttons have no empty or error state; errors render in `.field__error` and `.launch-form__error` | | | | |

### Window control (`.win-btn`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | transparent | n/a (labelled by aria-label) | none | none | 44×44, 13px dot |
| hover | chrome-deep | n/a | none | none | dot unchanged |
| focus-visible | same | n/a | none | none | 3px navy outline inset by 2px |
| active | chrome-deep | n/a | none | none | same as hover |
| disabled | n/a: window controls are always available while the window shows | | | | |
| empty / loading / error | n/a: no data, no wait, no error path | | | | |

### Menu item (`.menu__item`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | transparent | ink | none | none | 44px tall, 12px side padding |
| hover | surface-soft | ink | none | none | |
| focus-visible | surface-soft | ink | none | none | 3px navy outline, 2px offset |
| active | surface-soft | ink | none | none | |
| disabled | transparent | ink-muted | none | none | `aria-disabled="true"` for Undo before a move; cursor not-allowed |
| checked | transparent | ink | none | none | `aria-checked="true"` shows the 16px tick SVG (View menu) |
| loading / error / empty | n/a: menu commands run instantly or open a dialog | | | | |

### Field (`input`, `select`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | surface | ink | line-strong | none | 44px high, placeholder ink-muted |
| hover | surface | ink | navy | none | |
| focus-visible | surface | ink | line-strong | none | 3px navy outline, 2px offset |
| active | surface | ink | navy | none | typing |
| disabled | n/a: fields stay editable while saving; submit handles the busy state | | | | |
| empty | surface | ink-muted placeholder ("Mia Fraser", "G-CKZ", "ASK 21") | line-strong | none | Time defaults to 10:45; Launch type defaults to Winch |
| loading | n/a: no async validation | | | | |
| error | crimson-tint | ink | crimson | none | `aria-invalid="true"`, crimson placeholder, inline `.field__error` |

### Strip (`.strip`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | waiting `#FFFFFF` / grid butter / airborne sky / landed mint | ink, soft ink, muted meta | strip-edge 1px, dotted 2px ink-soft top | shadow-strip | 136-150px card; one navy action |
| hover | same | same | same | same | action button shifts to navy-hover |
| focus-visible | same | same | same | same | focus ring on the action button |
| active | same | same | same | same | action shifts to navy-active |
| entering | same | same | same | same | 220ms slide/stamp animation on move or new flight |
| disabled / loading / error / empty | n/a: strips are never disabled; loading is the bay skeleton while Syncing; empty is the bay empty panel | | | | |

### Bay empty panel (`.bay-empty`, `.board-empty`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | surface-soft / surface | ink + muted body | dashed line-strong 1px | none | 16px padding; centred copy, one outline or primary button |
| hover / focus / active | button states from Button above | | | | |
| disabled / loading / error | n/a: panels only appear when a bay or search has no strips | | | | |

### About dialog (`.about`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default (closed) | n/a: not rendered | | | | Native `<dialog>` without `open` |
| open | surface | ink | line-strong 1px | shadow-dialog | 20px padding, backdrop scrim, focus on "Close about window" |
| focus-visible | same | same | same | same | 3px navy ring on the button |
| hover / active | button states from Button above | | | | |
| disabled / loading / error / empty | n/a: static content with one close action | | | | |

### Status bar (`.statusbar`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | chrome | ink-muted, message ink | line top 1px | none | 11px mono, live region on the message |
| empty / loading / error / disabled | n/a: it is a passive live region; messages change with app state | | | | |

## 11. Phone behavior (360px)

- Desk padding drops to 8px; the window fills the width with a 10px radius on the desk; no page scrolls sideways (scrollWidth 360 = viewport 360).
- Title bar: glider mark + "UPDRAFT" + "— Launch queue" (full title and organisation line hidden), three 44px controls stay; height grows to 53px when the short title wraps.
- Menu bar: File, Edit, View, Help fit one row (200px of 342px); dropdowns open inside the window (Help right-aligned).
- Toolbar: search on row 1, the five view buttons on row 2 (302px of 310px), Log a flight + Sync tower log + Reset demo on row 3; all 44px high.
- Workspace: h1 24px, "SAMPLE DATA" tag may wrap beneath it; form fields two per row at 130px min width, with Time + "Add to waiting" on the third row; launch date/sub line wraps to two lines.
- Bays stack in order (Waiting, Grid, Airborne, Landed); each strip is full width (310px) with the same internal order; first strip action at y=784.
- Status bar wraps to two lines; "Filed today" sits at the end.
- Desk notes stack copy and button; About dialog is `100vw - 20px` wide.
- At 200% zoom on 1440 (720px layout) the bay grid wraps to 2×2, the toolbar wraps, the form wraps, and nothing clips or leaves the viewport (clipped 0, off-screen 0).

## 12. References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait (layout / type / color / motion) | Why it fits this product | Where it shows (token / layout / selector) |
|---|------------------------------------------|--------------------------------------------------|--------------------------|--------------------------------------------|
| 1 | Transmit 5 for Mac (Panic, https://panic.com/transmit/) | Layout and chrome: a real desktop window — title bar with document name, toolbar, split panes and a bottom status bar — with compact rows instead of web-page spacing. | The launch queue should feel like a Mac tool at the airfield office, not a web dashboard; the instructor needs window furniture they already know. | `.titlebar[data-titlebar]` 48px with document title and `[data-window-controls]`; `.toolbar`; `.statusbar` footer; `.bays` four-pane workspace; 13px body. |
| 2 | Flightradar24 (https://www.flightradar24.com) | Color and layout: colour-coded flight tags (yellow, blue) on a dark slate surface, each tag carrying a callsign and a time. | Glider strips change colour by bay, so the board reads at a glance from across the desk; callsign plus time is the same first glance. | `--color-desk` `#1B2632` with dot pattern; `.strip--waiting/grid/airborne/landed` paper colours `#FFFFFF`/`#FFE28C`/`#C6E6F2`/`#C4E9D2`; `.bay__rule--*` colour rails; `.strip__time` + `.strip__callsign` meta order. |
| 3 | Things 3 for Mac (https://culturedcode.com/things/) | Type and density: compact single-line rows, a quiet heading hierarchy and one clear action per row. | A volunteer launch marshal needs one action per strip and no clutter; density comes from rhythm, not tiny text or decoration. | `.strip` one navy `.strip__action` per card; 20px callsign over 13px pilot line; `.bay__title` 20px uppercase; no sidebar; 44px controls. |

All three references are named real products with working URLs, a specific borrowed trait and a fit reason; every trait is visible on the running screen. Nothing is copied: colours, type, copy and the three SVG drawings are original.

## 13. Constitution check gate

| Rule | Requirement (short) | Result | Evidence |
|------|---------------------|--------|----------|
| C-001 | Whole queue as strips in four bays, every strip complete | Pass | `.bays` renders 5 `[data-strip]` cards in Waiting 2 / Grid 1 / Airborne 0 / Landed 2; each has time, id, launch tag, callsign+glider, pilot+kind, action |
| C-002 | No stat cards, charts, marketing copy, sidebar or landing sections | Pass | `statCardRows: []`; `images: 0`; no `<aside>` or marketing section in `index.html`; only chrome + form + bays + status bar |
| C-003 | One navy action per strip and one navy submit | Pass | `.strip__action` is the only filled button on a strip (5 total); `#launch-submit` is the only filled button in the form; other buttons are outline |
| B-001 | One named idea sentence | Pass | Section 1: "The desktop app that puts the gliding club's launch queue on colour-coded paper flight strips and moves each strip across four bays with one click." Quoted in `review.md` |
| B-002 | Product doing its job on screen | Pass | 12 controls in `main` (7 in first viewport at 360, 12 at 1440); strip move/launch/land/file and log-a-launch work; no marketing placeholder |
| B-003 | Review answers both bar questions with evidence | Pass | `review.md` section 2 names `[data-strip][data-id="ST-014"] [data-action]` at y=784, the butter/sky/mint RGB values, counts and status strings |
| B-004 | Two or more named real references with trait, fit reason and placement | Pass | Section 12: Transmit 5, Flightradar24, Things 3 for Mac, each with URL, borrowed trait, fit reason and selectors/tokens where it shows |
| B-005 | Copy pass | Pass | `copySignals`: lorem 0, placeholderNames 0, vagueControls 0; 23 visible controls + 10 menu items labels name real actions; all counts/times computed; "Sample data" tag present |
| A-001 | Contrast 4.5:1 body, 3:1 large | Pass | Lowest 5.55:1 (`span.strip__id`, `#47586A` on `#C4E9D2`, 13px 500); 0 failures of 78 (360) and 79 (1440) text nodes; 4 placeholders min 7.31:1 |
| A-002 | No horizontal scroll at 360 / 1440 | Pass | scrollWidth 360 vs 360 and 1440 vs 1440 |
| A-003 | Tap targets >= 44x44 at 360 | Pass | 0 failures of 29 tap targets at 360 (and 1440); smallest 44x44 (`#win-min/.win-btn`) |
| A-004 | 200% zoom readable, no clipping | Pass | 1440 zoom 200%: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen |
| A-005 | Visible focus indicator | Pass | `:focus-visible` 3px `#173D5F` ring, 2px offset (inset on window controls; butter `#FFE28C` on desk notes and skip link); menu Esc focus returns handled |
| A-006 | One h1, heading order, landmarks, names | Pass | 1 h1, h1 > h2 > h3 order; landmarks header 1, main 1, footer 1; 0 unnamed controls; svg art labelled |
| A-007 | Reduced motion off | Pass | `prefers-reduced-motion: reduce`: 0 elements with motion (measured) |
| A-008 | Empty/error/loading/disabled states | Pass | ST-001..ST-016 reached; `states.reached` all true (empty, loading, error, disabled, success) |
| S-01 | No purple/blue gradient hero | Pass | `gradients: []` at both widths; desk uses a dot-pattern data URI, not a gradient |
| S-02 | No three icon cards in a row | Pass | `threeItemRows: []`; window controls are 44px buttons (< 80px), bays are four columns |
| S-03 | No fake stat cards | Pass | `bigNumbers: []`; counts are 13px chips/lines derived from data; no ratings, uptime or user counts |
| S-04 | No emoji | Pass | `emojiCount: 0`; icons are inline SVG (magnifier, tick, glider mark, art) |
| S-05 | Not everything centered | Pass | 23 of 25 text blocks start-aligned at 360 (24 of 26 at 1440); only the two empty panels centre |
| S-06 | No glass blur | Pass | `backdropBlur: []`; dialog backdrop is a flat scrim |
| S-07 | Not Inter only | Pass | Three families loaded and used: IBM Plex Sans (28 nodes), Barlow Condensed (18), JetBrains Mono (32) at 1440; no Inter |
| S-08 | No gradient wordmark | Pass | Wordmark is Barlow Condensed ink text with a self-made solid SVG glider mark; `gradientText: []` |
| S-09 | No filler copy | Pass | `fillerHits: []`; copy is queue-specific (strips, bays, registrations, times) |
| S-10 | No stock hero art | Pass | `images: 0`; the only art is the self-made glider SVG (credited) and the strip/magnifier SVG; no stock photo or blob |
| S-11 | No default Tailwind palette | Pass | `defaultPaletteHits: []`; palette is slate desk + navy + butter/sky/mint strips |
| S-12 | No pill eyebrow | Pass | `pillCount: 0`; tags are 3px-radius rectangles, buttons 6px radius |
| S-13 | No cream + terracotta default | Pass | `warmDefault.hit: false`; creamSurfaces [], rustAccents [] (desk hue 210, window hue 210; no accent in rust range) |
| S-14 | No oversized editorial serif hero | Pass | h1 Barlow Condensed 24px (360) / 30px (1440), sans-serif, well under 56px; first 800px full of product UI |
| S-15 | Product shown working | Pass | Four bays with 5 working strips in the first viewport at 1440 (Airborne empty panel at 360); 12 controls in main; move/launch/land/file verified |
| S-16 | Not words and rules only | Pass | `visualMix`: illustrations 1 (168x105 glider, first viewport at 1440), keyframes 2, animatedElements 6, rendered product UI 12 controls; textured desk pattern on body |
| S-17 | No numbered 1-2-3 proof | Pass | `numberedProof: []`; no ordered list in main |
| S-18 | No two pricing cards | Pass | `twoPriceCards: []`; no price or plan cards in the app |
| S-19 | No fake or decorative chrome | Pass | `fakeChrome: []`; the only `[data-titlebar]` / `[data-window-controls]` sit inside the desktop app window; all three window controls work (windowControls pass); no browser bar or device status bar |
| S-20 | No rows of big stat cards | Pass | `statCardRows: []`; bay counts are 13px text chips, sub line and status line are 13px mono text |
| S-21 | No dead controls | Pass | 23 controls + 10 enabled menu items each clicked once after a fresh reload: 0 dead (`deadControls.count: 0`, 33 checked); Undo intentionally `aria-disabled="true"` before a move and enabled after |
| S-22 | Every list/table/form has its states | Pass | Board list: empty (ST-001..ST-005), loading (ST-010, 12 skeletons), error n/a in-memory (ST-017), disabled n/a on strips; form: error (ST-006/009), busy/disabled (ST-007), success (ST-008); sync success (ST-011) |
| S-23 | Chrome and density fit an app screen | Pass | Desktop chrome: 48px real title bar + 3 working window controls + menu bar + status bar, no left rail or marketing hero/footer; body 13px (sizes 11/12/13), workspace headings 18-20px, h1 24/30px, all controls/menu rows 44px; strips are 136-150px cards, no table rows |
| S-24 | Not a static mock | Pass | First-viewport control "Move to grid" on `[data-strip][data-id="ST-014"]` at y=784 (360) moves the strip to Grid, turns it `rgb(255, 226, 140)`, updates counts to Waiting 1 / Grid 2, status "G-CKZ moved to Grid."; 23 working controls |

### Violations

None.

## 14. Token map

| Token | Value | Used by |
|-------|-------|---------|
| `--color-desk` | #1B2632 | body |
| `--color-window` | #F5F7F9 | .app-window; .toolbar |
| `--color-window-edge` | #0D151D | .app-window |
| `--color-chrome` | #E2E8EE | .titlebar; .menubar; .btn:disabled; .statusbar |
| `--color-chrome-deep` | #D3DCE5 | .win-btn:hover; .menubar__btn:hover; .btn:active |
| `--color-surface` | #FFFFFF | .menu; .search__input; .view-btn; .btn; +7 more |
| `--color-surface-soft` | #EEF2F5 | .menu__item:hover; .btn:hover; .bay-empty |
| `--color-ink` | #111A22 | body; .btn--desk; .btn--desk:hover; .glider-mark; +11 more |
| `--color-ink-soft` | #2C3D4D | .strip; .strip__glider |
| `--color-ink-muted` | #47586A | .titlebar__full, .titlebar__short; .titlebar__org; .menu__item[aria-disabled="true"]; .search__icon; +16 more |
| `--color-navy` | #173D5F | .skip-link; .desk-note; .menubar__btn[aria-expanded="true"]; .search__input:hover; +11 more |
| `--color-navy-hover` | #102C46 | .btn--primary:hover; .strip__action:hover |
| `--color-navy-active` | #0B2135 | .desk-note; .btn--primary:active; .strip__action:active |
| `--color-on-navy` | #FFFFFF | .skip-link; .desk-note; .menubar__btn[aria-expanded="true"]; .view-btn[aria-pressed="true"]; +5 more |
| `--color-on-navy-soft` | #D6E2EE | .desk-note__body |
| `--color-line` | #C3CED8 | .titlebar; .menubar; .toolbar; .launch-form; +3 more |
| `--color-line-strong` | #647687 | .menu; .search__input; .view-btn; .btn; +7 more |
| `--color-butter` | #FFE28C | .btn--desk; .strip--grid; .art-sun; .art-canopy; +1 more |
| `--color-butter-deep` | #F2CE6E | .btn--desk:hover |
| `--color-sky` | #C6E6F2 | .strip--airborne; .art-hill--back |
| `--color-mint` | #C4E9D2 | .strip--landed; .art-hill--front |
| `--color-strip-waiting` | #FFFFFF | .strip; .art-ticket |
| `--color-strip-edge` | #7C8D9C | .strip |
| `--color-rail-waiting` | #8FA3B5 | .bay__rule--waiting |
| `--color-rail-grid` | #C58B00 | .bay__rule--grid |
| `--color-rail-airborne` | #2D7F9C | .bay__rule--airborne |
| `--color-rail-landed` | #2E7D5B | .bay__rule--landed |
| `--color-crimson` | #A3123A | .launch-form__error; .field__input[aria-invalid="true"]; .field__input[aria-invalid="true"]::placeho...; .field__error |
| `--color-crimson-tint` | #FBECEF | .launch-form__error; .field__input[aria-invalid="true"] |
| `--color-skeleton` | #DCE3EA | .skel-strip; from |
| `--color-skeleton-deep` | #CBD5DE | to |
| `--color-dot-min` | #2F8A6B | .win-dot--min |
| `--color-dot-max` | #C58B00 | .win-dot--max |
| `--color-dot-close` | #B3203F | .win-dot--close |
| `--color-focus` | #173D5F | :focus-visible |
| `--color-focus-on-desk` | #FFE28C | .skip-link; .skip-link:focus-visible; .btn--desk:focus-visible |
| `--color-backdrop` | rgba(10, 16, 22, 0.62) | .about::backdrop |
| `--desk-pattern` | dot-grid SVG data URI (self-made) | body |
| `--desk-pattern-size` | 28px | body |
| `--font-display` | "Barlow Condensed", "Arial Narrow", Arial, sans-serif | .desk-note__title; .titlebar__app; #board-title; #launch-title; +5 more |
| `--font-body` | "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif | body; .menubar__btn; .menu__item; .view-btn; +1 more |
| `--font-mono` | "JetBrains Mono", "Courier New", monospace | .titlebar__org; .workspace__sub; .tag--sample; .field__label; +5 more |
| `--text-2xs` | 0.6875rem | .titlebar__org; .strip__tag; .statusbar; .about__meta |
| `--text-xs` | 0.75rem | .view-btn; .tag--sample; .launch-form__error; .field__label; +2 more |
| `--text-sm` | 0.8125rem | body; .desk-note__body; .titlebar__full, .titlebar__short; .menubar__btn; +11 more |
| `--text-md` | 0.875rem | .skip-link; .about__copy |
| `--text-xl` | 1.125rem | #launch-title; .bay-empty__title |
| `--text-2xl` | 1.25rem | .desk-note__title; .titlebar__app; .bay__title; .strip__callsign; +1 more |
| `--text-3xl` | 1.5rem | #board-title; .about__title |
| `--text-4xl` | 1.875rem | #board-title |
| `--weight-regular` | 400 | .menu__item; .search__input; .launch-form__hint; .field__input; +6 more |
| `--weight-semibold` | 600 | .skip-link; .titlebar__full, .titlebar__short; .menubar__btn; .view-btn; +3 more |
| `--weight-bold` | 700 | .desk-note__title; .titlebar__app; #board-title; #launch-title; +5 more |
| `--leading-none` | 1 | .titlebar__app; .titlebar__org; .menubar__btn; .view-btn; +8 more |
| `--leading-tight` | 1.1 | .desk-note__title; #launch-title; .bay__title; .strip__callsign; +2 more |
| `--leading-snug` | 1.25 | .titlebar__full, .titlebar__short; .menu__item; .search__input; .btn; +7 more |
| `--leading-normal` | 1.4 | body; .desk-note__body; .bay-empty__body; .board-empty__body; +1 more |
| `--leading-relaxed` | 1.5 | .about__copy |
| `--tracking-wide` | 0.04em | .desk-note__title; .titlebar__app; #board-title; #launch-title; +6 more |
| `--tracking-wider` | 0.08em | .titlebar__org; .tag--sample; .field__label; .about__meta |
| `--space-1` | 4px | .desk-note__copy; .titlebar; .titlebar__id; .titlebar__title; +15 more |
| `--space-1-5` | 6px | .btn; .launch-form; .bay__count; .strip__meta; +4 more |
| `--space-2` | 8px | .skip-link; .titlebar; .titlebar__id; .menu__item; +14 more |
| `--space-2-5` | 10px | .search__input; .btn; .launch-form; .launch-form__error; +4 more |
| `--space-3` | 12px | .desk-note; .titlebar; .menubar__btn; .menu__item; +7 more |
| `--space-4` | 16px | .skip-link; .desk; .desk-note; .workspace; +2 more |
| `--space-5` | 20px | .desk-note; .menu; .bay__count; .about; +1 more |
| `--space-6` | 24px | .board-empty |
| `--radius-xs` | 3px | .tag--sample; .bay__count; .bay__rule; .strip__tag |
| `--radius-sm` | 4px | .menubar__btn; .menu__item; .view-btn; .launch-form__error |
| `--radius-md` | 6px | .skip-link; .win-btn; .menu; .search__input; +5 more |
| `--radius-lg` | 8px | .launch-form; .board-empty |
| `--radius-window` | 10px | .app-window; .desk-note; .titlebar; .statusbar; +1 more |
| `--radius-round` | 50% | .win-dot; .spinner |
| `--border-hair` | 1px | .app-window; .desk-note; .titlebar; .menubar; +16 more |
| `--border-2` | 2px | .skip-link; .menu__check; .search__icon; .spinner; +7 more |
| `--focus-width` | 3px | :focus-visible |
| `--focus-offset` | 2px | :focus-visible; .win-btn:focus-visible |
| `--shadow-window` | 0 28px 70px rgba(6, 11, 17, 0.55) | .app-window |
| `--shadow-strip` | 0 1px 0 rgba(17, 26, 34, 0.18), 0 4px 10px rgba(17, 26, 3... | .strip |
| `--shadow-panel` | 0 1px 2px rgba(17, 26, 34, 0.06) | .launch-form |
| `--shadow-menu` | 0 10px 24px rgba(6, 11, 17, 0.28) | .menu |
| `--shadow-dialog` | 0 24px 60px rgba(6, 11, 17, 0.45) | .about |
| `--shadow-desk-note` | 0 18px 44px rgba(6, 11, 17, 0.45) | .desk-note |
| `--duration-fast` | 140ms | .view-btn; .btn |
| `--duration-mid` | 220ms | .strip.is-entering; .about[open] |
| `--duration-slow` | 320ms | .app-window |
| `--duration-sync` | 700ms | .is-syncing .spinner; .skel-strip |
| `--ease-out` | cubic-bezier(0.2, 0.7, 0.3, 1) | .app-window; .view-btn; .btn; .about[open] |
| `--ease-stamp` | cubic-bezier(0.34, 1.56, 0.64, 1) | .strip.is-entering |
| `--window-max` | 1180px | .app-window; .desk-note |
| `--desk-pad` | 24px | .desk |
| `--desk-pad-phone` | 8px | .desk |
| `--content-pad` | 16px | .toolbar; .workspace; .statusbar |
| `--tap-min` | 44px | .skip-link; .win-btn; .menu__item; .search__input; +3 more |
| `--titlebar-h` | 48px | .titlebar |
| `--bar-h` | 44px | .menubar__btn; .statusbar |
| `--menu-min-w` | 208px | .menu; .search; .board-empty__body; .about__art |
| `--field-min` | 130px | .field |
| `--time-width` | 112px | .field--time |
| `--submit-min` | 150px | .launch-form__submit |
| `--bay-min` | 228px | .bays |
| `--search-indent` | 34px | .search__input |
| `--dialog-max` | 448px | .about |
| `--art-window` | 26px | .glider-mark |
| `--empty-art-w` | 168px | .bay-empty__art; .board-empty__art |
| `--dot-size` | 13px | .win-dot |
| `--spinner-size` | 14px | .spinner |
| `--skel-h` | 150px | .skel-strip |
| `--skip-offset` | -72px | .skip-link |
| `--rail-height` | 4px | .bay__rule |
| `--icon-16` | 16px | .menu__check; .search__icon |
| `--z-desk-note` | 10 | .desk-note |
| `--z-skip` | 20 | .skip-link |
| `--z-menu` | 30 | .menubar; .menu |
