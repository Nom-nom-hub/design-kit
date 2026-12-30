# Updraft: gliding club launch queue

A Design Kit round 3 example of a **desktop app window**: a real title bar, window controls, menu bar, toolbar and status bar around a working launch queue. No build step, no network, no dependencies at runtime.

**Updraft** is a fictional desktop app for **Kinross Gliding Club**'s Saturday flying. The five strips and every count, time and filed number are sample content. The board lives in memory and resets when the page reloads.

**One named idea (`B-001`):** *the desktop app that puts the gliding club's launch queue on colour-coded paper flight strips and moves each strip across four bays with one click.*

## What is here

| Path | What it is |
|------|------------|
| `index.html` | The app window: title bar with three window controls, menu bar, toolbar, Log a launch form, four bays, status bar and the About dialog. |
| `styles.css` | All component CSS, built only from `tokens.css` (115 tokens, all used; 0 raw hex/rgb/hsl; 0 raw px outside media queries). |
| `app.js` | Vanilla JS for strip moves, filing, undo, form validation and save, sync loading, menu commands, window controls and the About dialog. |
| `designs/001-launch-queue/tokens.css` | The 115 design tokens (colours, type, spacing, radii, borders, shadows, motion, layout). |
| `fonts/` | Self-hosted `.woff2` files: Barlow Condensed 600/700, IBM Plex Sans 400/600, JetBrains Mono 500. |
| `designs/001-launch-queue/design.md` | Brief, surface, audience, feeling, 3 real references, full copy (`CP-001`..`CP-010`), sections, 18 states, 22 interactions, 61 requirements, measurable checks. |
| `designs/001-launch-queue/direction.md` | Named idea, palette with measured ratios, type, spacing, motion, chrome and working controls, layout, components, phone behavior, references (`B-004`), 40-rule constitution gate (all Pass), token map. |
| `designs/001-launch-queue/tasks.md` | 20 tasks in three phases, all ticked, plus the coverage table for all 61 requirement IDs. |
| `designs/001-launch-queue/checklist.md` | 25 owner questions, all answered Yes, with the owner verdict. |
| `designs/001-launch-queue/analyze-report.md` | Read-only cross-check: 8 areas, 0 findings, `CRITICAL 0 \| HIGH 0 \| MEDIUM 0 \| LOW 0`. |
| `designs/001-launch-queue/review.md` | Final review: **PASS**, 0 critical / high / medium / low; bar answers, reference check, copy pass, measured checks, app checks and the `S-01`..`S-24` table with evidence. |
| `designs/001-launch-queue/measurements.json` | Raw Chromium 161.0.8219.4 measurements (360 and 1440) and all interaction evidence. |
| `designs/001-launch-queue/review-360.png`, `review-1440.png` | Full-page screenshots from the final build (360×1932, 1440×800). |
| `interactions.mjs` | Page-specific checks used by `verify.mjs`: window controls, menus, dialog, strip flow, form, sync, search/filter, empty states, control sweeps, copy labels. |
| `verify.mjs` | Copy of the shared round 3 Chromium measurement script (`examples/verify-app.mjs`). |
| `package.json` | `npm run verify` script and dev dependencies (Playwright + the three Fontsource packages). |
| `.designkit/memory/constitution.md` | Ratified Updraft constitution (v3.0.0): 3 principles, concrete defaults, `A-001`..`A-008`, `B-001`..`B-005`, `S-01`..`S-24`. |

**Hosted page path:** `examples/updraft/index.html`. It needs `styles.css`, `app.js`, `fonts/` and `designs/001-launch-queue/tokens.css` beside it (all relative paths; works from `file://` or any static host).

## What the app does

- **Real window chrome.** 48px title bar with the self-made glider mark, "UPDRAFT — Saturday launch queue", "KINROSS GLIDING CLUB" and three 44×44 dot controls: **Minimize window** collapses the window to a desk bar with **Restore window**; **Maximize window** fills the desk and relabels itself **Restore window size**; **Close window** shows a "Window closed." panel with **Reopen Updraft**. No website left rail, no fake browser bar.
- **Working menu bar.** File (Log a flight, Sync tower log, Close window), Edit (Undo last move, Clear search and filter), View (Show all bays, Waiting only, Grid only, Airborne only, Landed only with check marks) and Help (About Updraft, a native modal with the glider drawing, demo note and self-made SVG credit). Esc and outside clicks close menus; Arrow keys move through items; Undo is `aria-disabled="true"` until the first move.
- **Toolbar.** Search across pilots, registrations, gliders, strip ids, times and bays; five view filters; Log a flight (focuses Pilot name); Sync tower log (720ms local sync with "Syncing…", disabled button, spinner and 12 skeleton strips); Reset demo.
- **Log a launch form.** Pilot name, Glider registration, Glider type, Launch type (Winch / Aero tow) and Time (default 10:45). Empty, short and duplicate registrations show specific errors, a summary alert, `aria-invalid` and focus on the first invalid field. A valid submit shows "Adding…" disabled for 420ms, adds ST-016 at the bottom of Waiting with the stamp animation, clears the form and returns focus to Pilot name.
- **Four bays of paper strips.** Waiting (white), Grid (butter), Airborne (sky) and Landed (mint). Each strip shows time, strip id, launch tag, registration + glider, pilot + flight kind and one navy action: **Move to grid** → **Launch** → **Land** → **File strip**. Every click repaints the strip in the next bay's colour, updates bay counts, the sub line, "N strips on the board", "Filed today" and the status message, and moves focus to the new action (or the Landed heading when filed). Undo last move restores the previous snapshot; a one-bay filter follows the strip to its new bay.
- **Designed empty states.** Airborne on load: self-made glider-on-the-tow-line drawing (168×105, `role="img"`), "No gliders airborne.", "Move a strip to Grid, then press Launch." and "Show Waiting bay". Waiting, Grid and Landed have their own panels; filing both landed strips empties Landed. Search with no match anywhere shows the strip-stack-and-magnifier drawing, "No flights match “zzz”." and "Clear search"; a bay with no matches while others match shows "No match in Waiting.".
- **Status bar.** "Local demo · sample data, resets on reload · 5 strips on the board", a live `role="status"` message ("Ready. Board shows 5 strips.", "G-CKZ moved to Grid.", "Added G-NEW · ASK 21 to Waiting.", …) and "Filed today: 0".

## Measured results

Measured in headless Chromium 161.0.8219.4 (Playwright 1.66.1) at 360×800 and 1440×800, DPR 1. Raw data: [`designs/001-launch-queue/measurements.json`](designs/001-launch-queue/measurements.json).

| Check | 360px | 1440px |
|-------|-------|--------|
| Horizontal overflow | none (scrollWidth 360 vs 360) | none (1440 vs 1440) |
| Text contrast, lowest | 5.55:1 (`span.strip__id`, `#47586A` on `#C4E9D2`); 0 failures of 78 + 4 placeholders | 5.55:1; 0 failures of 79 + 4 placeholders |
| Tap targets under 44×44 | 0 of 29; smallest 44×44 | 0 of 29; smallest 44×44 |
| 200% zoom at 1440 | n/a | pass: layout 720, scrollWidth 1440, clipped 0, off-screen 0 |
| Console / page / request errors | 0 | 0 |
| Fonts in use | Barlow Condensed, IBM Plex Sans, JetBrains Mono | same |
| Density | h1 24px, workspace headings 18-20px, median body 13px (sizes 11/12/13), controls + menu rows 44px | h1 30px, headings 18-20px, median body 13px |
| Chrome | desktop-app: titlebar 1, window controls 3, menubar 1, fakeChrome 0 | same |
| Stat-card rows / dead links / missing anchors | 0 / 0 / 0 | 0 / 0 / 0 |
| Copy signals | lorem 0, placeholder names 0, vague labels 0 | same |
| Visual mix | illustrations 1 (168×105), keyframes 2, animated elements 6 | illustration in first viewport |
| Reduced motion | pass: 0 elements with motion | n/a |

Interaction evidence (`interactions` in `measurements.json`, all pass):

- **First viewport (360×800):** `[data-strip][data-id="ST-014"] [data-action]` "Move to grid" at **y=784**, 44px high.
- **Strip flow:** ST-014 Waiting (`#FFFFFF`) → Grid (`rgb(255,226,140)`, action "Launch", focus "Launch", counts 1/2/0/2) → Airborne (`rgb(198,230,242)`, action "Land") → Landed (`rgb(196,233,210)`, action "File strip") → filed (4 strips, "G-CKZ filed. 4 strips on the board.", focus `[data-bay-heading="landed"]`) → Undo ("Undid the last move: G-CKZ is back in Landed.", filed 0, focus "File strip").
- **Window controls:** minimize → mini bar + focus `#restore-min-btn`; maximize → class, `aria-pressed="true"`, label "Restore window size", status "Window maximized to the desk."; restore → "Maximize window"; close → "Window closed." + focus `#reopen-btn`; reopen → focus `#win-close`.
- **Menus:** File opens and Esc closes with focus back on File; File > Log a flight → focus `#pilot`; View > Waiting only → only Waiting bay, toolbar Waiting pressed, menu checked, status "Showing Waiting bay only."; View > Show all bays → 4 bays; Help > About → dialog "About Updraft", focus `#about-close`; close button and Esc both close it and return focus to Help; File > Close window closes the window.
- **Form:** empty submit → summary "4 fields need a fix before this launch can be added.", four field errors, four `aria-invalid="true"`, focus Pilot name, status "Launch not added: 4 fields need a fix."; valid submit → "Adding…" disabled, status "Adding launch to Waiting…", then ST-016 "G-NEW · ASK 21 / Nell Grant · Logged at the desk / Winch" in Waiting, status "Added G-NEW · ASK 21 to Waiting.", strip count "6 strips", form cleared, focus Pilot name; duplicate G-NEW → "G-NEW is already on the board. File its strip or use another registration.", focus Glider registration.
- **Sync:** mid-flight "Syncing…", disabled, spinner visible, `aria-busy="true"`, 12 skeleton strips, 0 strips shown, status "Syncing tower log…"; after 720ms button enabled, 5 strips, `aria-busy="false"`, status "Tower log synced — no new flights. 5 strips on the board.", focus Sync.
- **Search and filters:** Waiting filter shows 1 bay; "mia" leaves ST-014, count Waiting 1, status "1 strip matches “mia”."; "zzz" shows board empty "No flights match “zzz”." + "Clear search"; Clear search keeps the Waiting filter and returns 2 strips; "priya" leaves ST-013 in Grid while Waiting shows "No match in Waiting."; emptying the search restores 5 strips and Airborne's "No gliders airborne.".
- **Empty states:** Airborne on load: "No gliders airborne.", "Show Waiting bay", art 168×105; the button switches to Waiting; filing ST-011 and ST-012 empties Landed ("No flights landed yet.", "Show Airborne bay", filed 2) and its button shows Airborne only.
- **Undo disabled:** before any move `aria-disabled="true"` and clicking changes nothing (5 strips, filed 0, status "Ready. Board shows 5 strips."); after moving ST-015 it is `"false"`.
- **Control sweeps:** 23 visible controls on load all changed the screen when clicked (23/23); 11 menu items, 10 enabled changed the screen, "Undo last move" recorded as intentionally disabled; `deadControls.count: 0` of 33 checked.
- **States reached:** empty, loading, error, disabled, success all true.

## References (`B-004`)

| # | Reference | Borrowed trait | Why it fits | Where it shows |
|---|-----------|----------------|-------------|----------------|
| 1 | Transmit 5 for Mac (Panic, https://panic.com/transmit/) | Layout / chrome: real desktop window — title bar with document name, toolbar, split panes, bottom status bar, compact rows. | An airfield office tool should use window furniture the instructor already knows. | `.titlebar[data-titlebar]` + `[data-window-controls]`, `.toolbar`, `.statusbar`, four-pane `.bays`, 13px body. |
| 2 | Flightradar24 (https://www.flightradar24.com) | Color / layout: colour-coded flight tags on a dark slate surface, each with callsign and time. | Strips recolour by bay so the board reads from across the desk. | Dark slate `#1B2632` desk with dot pattern; white/butter/sky/mint strips and bay rails; time then callsign order. |
| 3 | Things 3 for Mac (https://culturedcode.com/things/) | Type / density: compact rows, quiet hierarchy, one clear action per row. | A volunteer launch marshal needs one action per strip and no clutter. | One navy `.strip__action` per card, 20px callsign over 13px pilot line, 20px uppercase bay titles, no sidebar. |

## Fonts

Self-hosted Latin-subset `.woff2` files copied from the Fontsource npm packages; all redistributed under the SIL Open Font License 1.1.

| Family | Weights | Files | Source package | Use |
|--------|---------|-------|----------------|-----|
| Barlow Condensed | 600, 700 | `fonts/barlow-condensed-600.woff2`, `barlow-condensed-700.woff2` | `@fontsource/barlow-condensed` 6.0.1 | Window title, wordmark, h1/h2, bay titles, strip callsigns |
| IBM Plex Sans | 400, 600 | `fonts/ibm-plex-sans-400.woff2`, `ibm-plex-sans-600.woff2` | `@fontsource/ibm-plex-sans` 6.0.1 | Body, UI, pilot lines, buttons, labels |
| JetBrains Mono | 500 | `fonts/jetbrains-mono-500.woff2` | `@fontsource/jetbrains-mono` 6.0.1 | Times, strip ids, tags, field labels, status bar |

The five faces are declared with `@font-face` in `styles.css` and referenced only through `--font-display`, `--font-body` and `--font-mono` in `tokens.css`. No Inter, no serif, no network font at runtime.

## Self-made SVG

All drawings are original SVG made for this demo, with no gradients:

- the 26px glider mark in the title bar;
- the 168×105 glider-on-the-tow-line illustration in the Airborne empty state (also used at 208px in the About dialog);
- the 168×104 strip-stack-and-magnifier illustration in the board search empty state;
- the 16px magnifier and menu tick icons.

Credit line: "Illustrations and glider mark: self-made SVG for this demo." (About dialog, README).

## Reproduce

From this folder (`examples/updraft`):

```sh
npm install
npx playwright install chromium
npm run verify
```

`npm run verify` runs `verify.mjs` in headless Chromium at 360×800 and 1440×800, writes `designs/001-launch-queue/measurements.json`, and overwrites `review-360.png` and `review-1440.png`. It waits for fonts and entrance animations, measures overflow, contrast, tap targets, 200% zoom, console errors, motion and reduced motion, the app and copy signals, then runs `interactions.mjs` (every control and menu item, strip flow, form, sync, search/filter, empty states, undo, copy labels) and exits after printing one summary line per width.

To view the app, open `index.html` directly in a browser; it is static and needs no server.

## Honest notes

- Updraft, Kinross Gliding Club, the pilots, gliders, registrations and strip numbers are fictional sample content. "Sample data" is shown in the workspace and "sample data, resets on reload" in the status bar; the board, undo history and filed count live in memory and reset on reload.
- **Sync tower log** is a local demo simulation: it waits 720ms, shows the real loading state (disabled button, spinner, 12 skeleton strips, `aria-busy`) and then reports "no new flights". There is no network request, so a list-level error state cannot occur (ST-017, n/a); form entry errors cover the error states.
- The first load renders the sample board immediately (ST-018, n/a); loading exists for the local sync and form save.
- Keyboard: skip link, Esc closes menus and the dialog, Arrow keys open and move through menus; Tab follows the DOM order (title bar controls, menu bar, toolbar, form, strips, status bar). The window does not implement tab trapping or OS-level window management; Minimize and Close are in-page states with Restore/Reopen.
- `designs/001-launch-queue/review.md` is the final PASS review for this build; `analyze-report.md` is the read-only cross-check saved before it. The checklist answers and owner verdict were completed by Teck as part of the walkthrough.
- The measurements and screenshots were produced by `npm run verify` in Chromium 161.0.8219.4 on 2026-12-29; re-run it after any code change.
