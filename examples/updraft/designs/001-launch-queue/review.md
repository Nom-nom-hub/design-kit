# Review: Updraft launch queue

> Design folder: designs/001-launch-queue | Verdict: **PASS** | Date: 2026-12-29
> Constitution: v3.0.0 | Surface: desktop app window (`data-app-type="desktop-app"`)
> Viewports: 360px, 1440px | Screenshots: `review-360.png`, `review-1440.png` | Raw data: `measurements.json` (Chromium 161.0.8219.4)
> Rule: FAIL if any CRITICAL or HIGH finding exists. Result: 0 critical, 0 high, 0 medium, 0 low, 0 slop findings.

## 1. Verdict

**PASS** — 0 critical, 0 high, 0 medium, 0 low. All 24 slop rules pass, B-001 to B-005 pass, every measurable check is green, and 33 of 33 enabled controls and menu items changed the screen when used.

## 2. The bar to clear (constitution section 5)

Named idea from `direction.md` (B-001):

> The desktop app that puts the gliding club's launch queue on colour-coded paper flight strips and moves each strip across four bays with one click.

| Question | Answer (specific, with selector or measured evidence) | Result |
|----------|------------------------------------------------------|--------|
| What is the one thing you remember? | The four bays of colour-coded paper strips — white **Waiting**, butter **Grid**, sky **Airborne**, mint **Landed** — each strip with one navy button that moves it on and repaints it. Clicking `[data-strip][data-id="ST-014"] [data-action]` ("Move to grid", at y=784 in the 360×800 viewport) turns the strip from white to `rgb(255, 226, 140)`, sets counts Waiting 1 / Grid 2, status "G-CKZ moved to Grid." and focus on the new "Launch" button; the next two clicks give `rgb(198, 230, 242)` in Airborne and `rgb(196, 233, 210)` in Landed. The empty Airborne bay's glider-on-the-tow-line drawing (168×105) is the quiet counterweight. | Pass |
| Where does the page show the product doing its job? | The whole first screen is the working app: `[data-app-type="desktop-app"]` with a real title bar (`[data-titlebar]`, `[data-window-controls]`: Minimize window, Maximize window, Close window), `role="menubar"` menu bar, toolbar, five live strips in four bays and a status bar. At 1440px, 12 controls sit in `main` and all 12 are in the first viewport; at 360px, 7 controls are in the first viewport including "Move to grid" at y=784. Moving, launching, landing and filing strips, undoing, logging `G-NEW · ASK 21` (ST-016) through `#launch-form`, filtering, searching and the 720ms tower-log sync all change the board; 23 visible controls plus 10 enabled menu items were used once each with 0 dead. | Pass |

### References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait | Why it fits | Where it shows on screen | Result |
|---|------------------------------------------|----------------|-------------|--------------------------|--------|
| 1 | Transmit 5 for Mac (Panic, https://panic.com/transmit/) | Layout and chrome: a real desktop window — title bar with document name, toolbar, split panes and a bottom status bar — with compact rows. | The launch queue should feel like a Mac tool at the airfield office, not a web dashboard. | `.titlebar[data-titlebar]` 48px with title "Updraft — Saturday launch queue" and three `[data-window-controls]` buttons; `.toolbar`; `.statusbar` footer; `.bays` four panes; 13px body. | Pass |
| 2 | Flightradar24 (https://www.flightradar24.com) | Color and layout: colour-coded flight tags (yellow, blue) on a dark slate surface, each with callsign and time. | Strips change colour by bay, so the board reads at a glance from across the desk. | `--color-desk` `#1B2632` with dot pattern; `.strip--waiting/grid/airborne/landed` paint `#FFFFFF`/`#FFE28C`/`#C6E6F2`/`#C4E9D2`; `.bay__rule--*` rails; time first, callsign second in `.strip__meta`/`.strip__callsign`. | Pass |
| 3 | Things 3 for Mac (https://culturedcode.com/things/) | Type and density: compact rows, a quiet heading hierarchy and one clear action per row. | A volunteer launch marshal needs one action per strip and no clutter. | One navy `.strip__action` per strip; 20px Barlow Condensed callsign over 13px pilot line; 20px uppercase bay titles; no sidebar; 44px controls. | Pass |

All three references are named real products with URLs, a specific borrowed trait, a fit reason and a visible place on the running screen. No generic or unnamed reference is used.

### Copy pass (B-005)

| Check | Evidence (quote the string and selector) | Result |
|-------|-------------------------------------------|--------|
| No lorem ipsum, filler, "coming soon" or placeholder names | Verifier `copySignals` at 360 and 1440: `loremHits: []`, `placeholderNameHits: []`, `fillerHits: []`, `vagueControls: []`. Real content: registrations G-CKZ, G-DHK, G-BTX, G-LDN, G-WRP; real clubs/roles (Mia Fraser · Dual instruction, Priya Shah · Solo, Winch / Aero tow, 10:20); "Sample data" tag in `#board-title` row and "Local demo · sample data, resets on reload" in `.statusbar`. | Pass |
| Every button, tab and menu label names what really happens | Clicked 23 controls and 10 enabled menu items once each after fresh reloads. "Move to grid" → strip in Grid, "G-CKZ moved to Grid."; "Launch" → Airborne; "Land" → Landed; "File strip" → strip removed, filed count 1, "G-CKZ filed. 4 strips on the board."; "Add to waiting" → validation errors or ST-016 added, "Added G-NEW · ASK 21 to Waiting."; "Sync tower log" → "Syncing…" then "Tower log synced — no new flights. 5 strips on the board."; "Reset demo" → "Demo reset — 5 strips back on the board."; "Log a flight" → focus on `#pilot`; "Show Waiting bay" → filter Waiting; "Minimize window" → "Updraft — Launch queue (minimized)" + "Restore window"; "Maximize window" → fills desk and relabels "Restore window size"; "Close window" → "Window closed." + "Reopen Updraft"; "Undo last move" → "Undid the last move: G-CKZ is back in Landed."; "Clear search and filter" → "Search cleared. Showing all bays."; View items → "Showing Waiting bay only." / "Showing all bays."; "About Updraft" → dialog opens; "Close about window" → closes and returns focus to Help. Every menu item label matched its real result. | Pass |
| Every headline names one concrete thing | `h1#board-title` "Today's launch queue"; `h2#launch-title` "Log a launch"; bay headings "Waiting", "Grid", "Airborne", "Landed"; empty titles "No gliders airborne.", "No flights landed yet.", "No match in Waiting.", "No flights match “zzz”."; dialog "About Updraft"; strip callsigns "G-CKZ · ASK 21". No slogan, no mood headline. | Pass |
| Every number, price, count and claim is true, computed, or marked sample | Counts come from the five sample strips: `[data-bay-count]` shows 2 / 1 / 0 / 2 and becomes 1 / 2 / 0 / 2 after the first move; `#board-sub` and `#strip-count` follow from 5 to 6 after adding ST-016; "Filed today" follows filings and undo (0 → 1 → 0); the "ST-016" id is the next sequence number; the "Kinross Gliding Club", pilots, registrations and times are declared sample data in the "Sample data" tag, status bar and About dialog. No user counts, ratings, uptime or statistics are claimed. | Pass |

No copy finding: no filler, no vague label, no label that promises something other than it does, no invented number. The copy pass stands.

## 3. Measured checks

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none | 360 vs 360 | 1440 vs 1440 | Pass |
| Text contrast (lowest ratio) | >= 4.5:1 | 5.55:1 (`span.strip__id`, `#47586A` on `#C4E9D2`, 13px 500), 0 failures of 78 text nodes + 4 placeholders | 5.55:1, 0 failures of 79 text nodes + 4 placeholders | Pass |
| Tap targets under 44x44px | 0 | 0 of 29; smallest 44×44 (`#win-min.win-btn`) | 0 of 29; smallest 44×44 | Pass |
| 200% zoom: sideways scroll / clipped text | none | n/a | zoom 200%: layout 720, scrollWidth 1440, clipped 0, off-screen 0 | Pass |
| Console errors / page errors / failed requests | 0 | 0 | 0 | Pass |
| Dead controls (used every control once) | 0 | 0 dead of 33 checked (23 visible controls + 10 enabled menu items); "Undo last move" intentionally `aria-disabled="true"` before a move, enabled after | same DOM | Pass |
| Empty state shown | yes | Airborne on load: "No gliders airborne." + glider art 168×105 + "Show Waiting bay"; Landed after filing both: "No flights landed yet."; search "zzz": board empty "No flights match “zzz”."; search "mia" under Waiting filter: "No match in Waiting." | same | Pass |
| Loading state shown | yes | Sync: "Syncing…" disabled, spinner visible, `aria-busy="true"`, 12 `.skel-strip` skeletons, strips shown 0 → then 5 strips restored, status "Tower log synced — no new flights. 5 strips on the board."; form save: "Adding…" disabled 420ms | same | Pass |
| Error state shown | yes | Empty form submit: summary "4 fields need a fix before this launch can be added." + 4 field errors + aria-invalid on 4 fields + focus `#pilot`; duplicate registration: "G-NEW is already on the board. File its strip or use another registration." + focus `#reg` | same | Pass |
| Disabled state shown | yes | Sync button disabled mid-sync; "Add to waiting" disabled and "Adding…" mid-save; "Undo last move" aria-disabled before any move | same | Pass |
| Success state shown | yes | Strip moved / filed / undone; ST-016 added ("Added G-NEW · ASK 21 to Waiting."); sync complete | same | Pass |
| Images / drawn illustrations / product UI on screen | product visible | rendered product UI: 12 controls in `main` (7 in first viewport); illustration 1 (Airborne panel, 168×105); images 0; textures 0; keyframes 2; animated elements 6 | illustration in first viewport; 12 of 12 controls in first viewport | Pass |
| Motion and reduced motion | on, off under reduce | 6 animated elements at load (window + 5 strips, 320ms/220ms, all finish); `prefers-reduced-motion: reduce`: 0 elements with motion | same | Pass |

### App screen checks (`S-19` to `S-24`)

| Check | Target | Measured / evidence | Result |
|-------|--------|---------------------|--------|
| App type and chrome (`S-19`, `S-23`) | chrome fits type; real title bar + window controls + menu bar on desktop; no fake chrome | `data-app-type="desktop-app"`; `[data-titlebar]` 1 (48px, title + org + glider mark), `[data-window-controls]` 3 buttons ("Minimize window", "Maximize window", "Close window"), `[data-menubar]` 1 (File/Edit/View/Help, 11 items), toolbar, `<footer class="statusbar">`; no sidebar, no marketing hero/footer, no fake browser bar; `fakeChrome: []`, `missingWindowChrome: []`; all three window controls work (windowControls pass). | Pass |
| Density (`S-23`) | body 13-16px, workspace headings 18-28px, h1 <= 40px, desktop rows 32-48px | h1 24px at 360 / 30px at 1440; workspace headings 18-20px (form 18, bays 20, callsigns 20, empty 18); body sizes 11/12/13px with median **13px** (11px only mono tags/org, 12px field labels/tag); all controls, inputs and menu items 44px; no table rows (`rowCount: 0`), strips are 136-150px card units. | Pass |
| First-viewport working control (`S-24`) | before → after with selector | `[data-strip][data-id="ST-014"] [data-action]` "Move to grid" at **y=784**, 44px high, inside 360×800: Waiting 2 / Grid 1 / Airborne 0 / Landed 2 → Waiting 1 / Grid 2 / Airborne 0 / Landed 2; paper `rgb(255,226,140)`; status "G-CKZ moved to Grid."; focus "Launch". | Pass |
| Lists, tables and forms states (`S-22`) | each list/table/form reaches empty, loading, error, disabled, success or n/a: reason | Board list: empty ST-001 (Airborne on load), ST-002 (Landed after filing both), ST-003 (search "zzz"), ST-004 (per-bay search), ST-005 (one-bay filter); loading ST-010 (12 skeletons, aria-busy); error n/a in-memory (ST-017); success ST-011. Form: error ST-006/ST-009, busy/disabled ST-007, success ST-008. Undo disabled ST-012. First-load loading n/a (ST-018). | Pass |
| Stat-card rows (`S-20`) | 0 | `statCardRows: []` at both widths; bay counts are 13px text chips, sub and status lines 13px mono. | Pass |
| Control click-through (`S-21`) | control → label → visible result | 23 visible controls and 10 enabled menu items clicked once each on fresh reloads: 23/23 controls changed, 10/10 menu items changed, `deadControls.count: 0`, 33 checked. Intentionally disabled: "Undo last move" before any move (enabled after, and undo works). | Pass |

## 4. Slop list (constitution section 4)

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero | Pass | `gradients: []` at 360 and 1440; desk uses a 28px dot-grid SVG data URI, window and panels are flat colours. |
| S-02 | Three icon cards in a row | Pass | `threeItemRows: []`; three window controls are 44px buttons (<80px tall); bays are four columns; no icon cards. |
| S-03 | Fake stat cards | Pass | `bigNumbers: []`; no numeric text 28px+; counts are 13px chips/lines computed from the five strips; no ratings, uptime or user claims. |
| S-04 | Emoji in headings, buttons or titles | Pass | `emojiCount: 0`; icons are inline SVG (glider mark, magnifier, menu tick, illustration). |
| S-05 | Everything centered | Pass | Align count 23 start / 2 center of 25 blocks at 360 (24 / 2 of 26 at 1440); only the two empty panels centre. |
| S-06 | Glass blur panels | Pass | `backdropBlur: []`; dialog backdrop is a flat `rgba(10,16,22,0.62)` scrim. |
| S-07 | Inter as the only font | Pass | Three families in use: IBM Plex Sans 28 nodes, Barlow Condensed 18, JetBrains Mono 32 at 1440; load faces: Barlow Condensed 600/700, IBM Plex Sans 400/600, JetBrains Mono 500; no Inter. |
| S-08 | Gradient logo wordmark | Pass | Wordmark is "UPDRAFT" in solid ink Barlow Condensed with a solid self-made glider SVG mark; `gradientText: []`; 0 SVG gradients. |
| S-09 | Filler copy | Pass | `fillerHits: []`; all copy is queue-specific (bays, strips, registrations, launch types, times). |
| S-10 | Generic stock hero art | Pass | `images: 0`; the only drawings are the self-made glider SVG (credited in About and README) and the self-made strip-stack/magnifier SVG; no photo, blob or undraw-style art. |
| S-11 | Default Tailwind indigo/slate palette | Pass | `defaultPaletteHits: []`; slate desk `#1B2632` + navy `#173D5F` + bay pastels, no Tailwind defaults. |
| S-12 | Pill badge eyebrow above the title | Pass | `pillCount: 0`; "SAMPLE DATA" is a 3px-radius rectangle, launch tags 3px, counts 3px. |
| S-13 | Cream + terracotta "warm" default palette | Pass | `warmDefault.hit: false` (`creamSurfaces: []`, `rustAccents: []`); desk hue 210°, window hue 210°; crimson `#A3123A` hue 340°, rail grid `#C58B00` hue 42°, close dot `#B3203F` hue 352° — none in the rust range. |
| S-14 | Oversized editorial serif hero with no visual anchor | Pass | h1 Barlow Condensed 700, 24px at 360 and 30px at 1440, sans-serif; not serif and far below 56px; the first 800px is full of product UI. |
| S-15 | Product landing page that never shows the product working | Pass | Four bays with five working strips in the first viewport at 1440 and Airborne's designed empty state at 360; `productUi`: 12 controls in main, 7 in first viewport at 360, 12 at 1440; move/launch/land/file/log/undo/sync verified. |
| S-16 | Entire look made of words and rules | Pass | `visualMix`: images 0, illustrations 1 (168×105 glider; first viewport at 1440), textures 0, keyframes 2, animatedElements 6, rendered product UI 12 controls; desk dot pattern is a background texture on `body`. Removing the words leaves a coloured board, strips, art and controls. |
| S-17 | Numbered 1-2-3 "how it works" list as the main proof | Pass | `numberedProof: []`; no `<ol>` in main; the bays are a live queue, not a steps list. |
| S-18 | Two pricing cards side by side as the pricing section | Pass | `twoPriceCards: []`; no price, plan or card row in the app. |
| S-19 | Fake or decorative chrome | Pass | `fakeChrome: []`; the only `[data-titlebar]` and `[data-window-controls]` belong to the desktop app window and all three controls work (minimize/restore, maximize toggle, close/reopen); no browser bar, address bar or fake device status bar exists. |
| S-20 | Rows of big stat cards as the dashboard | Pass | `statCardRows: []` at both widths; counts are 13px text chips and a 13px mono sub line, never big number cards. |
| S-21 | Dead controls | Pass | 23/23 visible controls and 10/10 enabled menu items changed the screen when clicked once after a fresh reload (`deadControls.count: 0`, 33 checked); "Undo last move" is `aria-disabled="true"` until the first move, then works ("Undid the last move: G-CKZ is back in Landed."). |
| S-22 | List, table or form without its states | Pass | Board list: empty (ST-001..ST-005), loading (ST-010: "Syncing…", aria-busy true, 12 skeletons), error n/a in-memory (ST-017), success (ST-011). Form: errors (ST-006 summary + 4 fields; ST-009 duplicate), busy/disabled (ST-007: "Adding…" disabled), success (ST-008: ST-016 added, form cleared). First-load loading n/a (ST-018). Undo disabled/enabled (ST-012). |
| S-23 | Marketing chrome or density inside an app screen; chrome that does not fit the app type | Pass | Real desktop chrome: 48px title bar, 3 working window controls, 44px menu bar with 4 dropdowns, toolbar, 44px status bar; no website left rail, no marketing hero or footer. Density: workspace body 13px (sizes 11/12/13, median 13), headings 18-20px, h1 24/30px, controls and menu rows 44px; strips are 136-150px paper cards, not table rows; no gap over 24px inside the workspace. |
| S-24 | Static app mock with no working task control | Pass | First-viewport control `[data-strip][data-id="ST-014"] [data-action]` "Move to grid" at y=784 changes data and state (bay, paper colour `rgb(255,226,140)`, counts 1/2/0/2, status, focus); 23 working controls in total and 11 menu items; nothing is read-only. |

## 5. Constitution check

| Rule | Result | Evidence |
|------|--------|----------|
| C-001 | Pass | Four bays, five strips, every strip carries time, id, launch tag, callsign+glider, pilot+kind and one action. |
| C-002 | Pass | `statCardRows: []`, `images: 0`; no aside, chart, marketing copy, sidebar or landing section in the DOM; only chrome, form, bays, status bar. |
| C-003 | Pass | One filled navy `.strip__action` per strip (5) and one navy `#launch-submit` in the form row; other buttons outline. |
| B-001 | Pass | Named idea sentence in `direction.md` section 1 and quoted in section 2 above; the board and strip actions deliver it. |
| B-002 | Pass | Working app in the first viewport: 4 bays at 1440 (12/12 controls in view) and "Move to grid" at y=784 at 360. |
| B-003 | Pass | Both bar questions answered with selectors and measured states in section 2. |
| B-004 | Pass | Three named real references with URL, borrowed trait, fit reason and where each shows; all visible. |
| B-005 | Pass | Copy pass: 0 lorem, 0 placeholder names, 0 vague labels, 23+10 labels matched to real results, computed numbers, "Sample data" marked. |
| A-001 | Pass | Lowest 5.55:1; 0 failures of 78 (360) / 79 (1440) text nodes; 4 placeholders at 7.31:1 or better. |
| A-002 | Pass | scrollWidth 360 vs 360, 1440 vs 1440. |
| A-003 | Pass | 0 failures of 29 tap targets at both widths; smallest 44×44. |
| A-004 | Pass | 200% zoom: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen. |
| A-005 | Pass | 3px `#173D5F` focus ring with 2px offset (inset on window controls; butter on desk notes/skip link); menu and dialog focus flows pass. |
| A-006 | Pass | 1 h1, order h1 > h2 > h3 (12 headings), landmarks header 1 / main 1 / footer 1, 0 unnamed controls, SVG art labelled by title. |
| A-007 | Pass | Reduced-motion pass: 0 elements with motion. |
| A-008 | Pass | ST-001..ST-016 reached: empty, loading, error, disabled, success; `states.reached` all true. |
| S-01 to S-24 | Pass | See the slop table above; all 24 rules Pass with measured evidence and 0 findings. |

### Violations

None.

## 6. Findings

| ID | Severity | Rule / Requirement | Finding | Where (selector or file) | Fix |
|----|----------|--------------------|---------|--------------------------|-----|
| — | — | — | No findings: 0 critical, 0 high, 0 medium, 0 low. | — | — |

## 7. What works (keep)

- The bay-coloured paper strips and the one navy action per strip: every click is a visible move, repaint, count change, status sentence and focus move.
- The designed Airborne empty state with the self-made glider-on-the-tow-line drawing: a real empty state that explains the next step and anchors the palette.
- Real desktop chrome that does what it says: Minimize/Restore, Maximize (relabel to "Restore window size"), Close/Reopen, and a menu bar whose 11 items all act.
- The Log a launch form: specific, fix-it field errors, duplicate and short-registration cases, a visible "Adding…" state, a stamp-animated ST-016 strip and a clean form afterwards.
- Honest sample data: "Sample data" tag, computed counts and times, "sample data, resets on reload" in the status bar, and self-made SVG credited in the About dialog.
- Keyboard and focus care: skip link, menu Arrow keys and Esc, dialog Esc and focus return, Undo focus on the restored strip.

## 8. Next action

- Owner: open `examples/updraft/index.html` in a browser at 1440 and 360, try the four strip actions, Undo, Log a launch, Sync and the menu bar, then copy the example to the hosted path. No open findings; re-run `npm run verify` only if the code changes.
