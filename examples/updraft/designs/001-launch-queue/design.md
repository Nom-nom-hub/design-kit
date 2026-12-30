# Design: Updraft launch queue

> Design ID: 001 | Slug: launch-queue | Status: clarified | Date: 2026-12-29
> Flow: `design.md` -> `clarify` -> `direction.md` + `tokens.css` -> `tasks.md` -> `checklist.md` -> implement -> `review.md`
> This file says WHAT and WHY. No tech choices: no hex colors, no font names, no frameworks, no CSS libraries.

## 1. One-line brief

- Surface: desktop app window (not a landing page, not a web app with a window drawn on it). App rules `S-19` (no fake chrome), `S-20` (no stat-card dashboard), `S-21` (no dead controls), `S-22` (states on every list, table and form), `S-23` (chrome and density fit a desktop app) and `S-24` (a real working task, not a static mock) apply.
- Brief: a desktop launch-queue app for Kinross Gliding Club's Saturday flying, where the duty instructor sees every glider on the field as a paper flight strip in one of four bays and moves it through the day with one click.
- **Named idea (B-001):** The desktop app that puts the gliding club's launch queue on colour-coded paper flight strips and moves each strip across four bays with one click.

## 2. Who it is for

- Primary person: the duty instructor and launch marshal at a small gliding club, often a volunteer working from the office PC between launches.
- What they already know: gliding, the field, the winch and the launch queue. They already keep paper strips on a board; they do not want a lesson in software.
- What they need to see in 10 seconds: who is waiting, what is on the grid, what is airborne and what landed, and the next action for every strip.
- Context and device: a desktop monitor at the airfield office in daylight, mouse and keyboard, sometimes a laptop or narrow window. Nobody uses this one-thumbed on a phone, but the page must still work at 360px wide (the kit's floor) as a narrow window.

## 3. The feeling, in plain words

- A flight-strip desk: a dark slate desk under a cool, crisp app window with real title bar, menu bar and status bar.
- Paper strips you can read from across the desk: white, butter, sky and mint strips that change colour as they move bay to bay; one navy action per strip.
- Quiet, technical type: condensed caps for callsigns and bay names, a plain body face for people, mono for times, counts and tags.
- One self-made drawing only where the eye rests: a glider climbing on the tow line in the empty Airborne bay.

## 4. Real references (3, never invented) — B-004

| # | Reference (name + URL or exact product) | What is borrowed (layout / type / color / motion) | Why it fits this product | Do not take |
|---|------------------------------------------|---------------------------------------------------|--------------------------|-------------|
| 1 | Transmit 5 for Mac (Panic, https://panic.com/transmit/) | Layout and chrome: a real desktop window — title bar with document name, toolbar, split panes and a bottom status bar — with compact rows instead of web-page spacing. | The launch queue should feel like a Mac tool at the airfield office, not a web dashboard; the instructor needs the window furniture they already know. | File-transfer columns, dark-only skin, FTP jargon, licence prompts. |
| 2 | Flightradar24 (https://www.flightradar24.com) | Color and layout: colour-coded flight tags (yellow, blue) on a dark slate surface, each tag carrying a callsign and a time. | Glider strips change colour by bay, so the board reads at a glance from across the desk; callsign plus time is the same first glance. | Map dominance, ads, paywall cards, tiny unreadable labels. |
| 3 | Things 3 for Mac (https://culturedcode.com/things/) | Type and density: compact single-line rows, a quiet heading hierarchy and one clear action per row. | A volunteer launch marshal needs one action per strip and no clutter; density comes from rhythm, not tiny text or decoration. | Sidebar navigation, rounded card stacks, Today/Upcoming planning views. |

## 5. Content — B-005 copy pass

| CP ID | Where | Copy |
|-------|-------|------|
| CP-001 | Title bar and menu bar | Wordmark "Updraft"; title "Updraft — Saturday launch queue" (short form at 360: "Updraft — Launch queue"); organisation "Kinross Gliding Club"; window controls "Minimize window", "Maximize window", "Close window". Menus: "File", "Edit", "View", "Help". File: "Log a flight", "Sync tower log", "Close window". Edit: "Undo last move", "Clear search and filter". View: "Show all bays", "Waiting only", "Grid only", "Airborne only", "Landed only". Help: "About Updraft". |
| CP-002 | Toolbar | Search placeholder and accessible name: "Find pilot, glider or strip". View buttons: "All bays", "Waiting", "Grid", "Airborne", "Landed". Actions: "Log a flight", "Sync tower log" (busy: "Syncing…"), "Reset demo". |
| CP-003 | Workspace head | h1 "Today's launch queue"; sub "Saturday 29 Dec · 5 strips on the board" (count computed from the board); tag "Sample data". |
| CP-004 | Log a launch form | h2 "Log a launch"; hint "Adds a white strip to Waiting."; labels "Pilot name" (placeholder "Mia Fraser"), "Glider registration" (placeholder "G-CKZ"), "Glider type" (placeholder "ASK 21"), "Launch type" (options "Winch", "Aero tow"), "Time" (default 10:45); submit "Add to waiting" (busy: "Adding…"). Errors: "Enter the pilot's name." / "Enter the glider registration, for example G-CKZ." / "That registration is too short. Use the letters and numbers on the fuselage, for example G-CKZ." / "G-NEW is already on the board. File its strip or use another registration." / "Enter the glider type, for example ASK 21." / "Enter a launch time, for example 10:45." Summaries: "One field needs a fix before this launch can be added." / "4 fields need a fix before this launch can be added." |
| CP-005 | Four bays and strips | Bay headings "Waiting", "Grid", "Airborne", "Landed" with live counts. Strips: "10:20 ST-014 WINCH G-CKZ · ASK 21 Mia Fraser · Dual instruction Move to grid"; "10:35 ST-015 WINCH G-DHK · K21 Tom Reid · Solo Move to grid"; "10:10 ST-013 AERO TOW G-BTX · Discus 2 Priya Shah · Solo Launch"; "09:05 ST-011 WINCH G-LDN · Junior Sam Okafor · Dual instruction File strip"; "09:20 ST-012 AERO TOW G-WRP · LS4 Jo Ellis · Solo File strip". A logged flight gets the next strip number (ST-016...) and the pilot line "<name> · Logged at the desk". |
| CP-006 | Empty states | Airborne: "No gliders airborne." / "Move a strip to Grid, then press Launch." / "Show Waiting bay". Waiting: "No gliders waiting." / "Log a launch above, or press Undo last move to bring a strip back." / "Log a flight". Grid: "Nothing on the grid." / "Move a waiting strip to Grid when the cable is ready." / "Show Waiting bay". Landed: "No flights landed yet." / "Land an airborne strip and it files here." / "Show Airborne bay". Per-bay search: "No match in Waiting." / "No strip in Waiting matches “mia”. Clear the search to see the rest." / "Clear search". Board search: "No flights match “zzz”." / "Try a pilot, a registration like G-CKZ, or a strip number like ST-014." / "Clear search". |
| CP-007 | Status bar and messages | Left: "Local demo · sample data, resets on reload · 5 strips on the board". Right: "Filed today: 0". Live message starts "Ready. Board shows 5 strips." Messages: "Log a flight: enter the pilot's name." / "Showing all bays." / "Showing Waiting bay only." (and each bay) / "Search cleared." / "Search cleared. Showing all bays." / "1 strip matches “mia”." / "5 strips match “g-c”.", "No flights match “zzz”." / "G-CKZ moved to Grid." / "G-CKZ moved to Airborne." / "G-CKZ moved to Landed." / "G-CKZ filed. 4 strips on the board." / "Undid the last move: G-CKZ is back in Landed." / "Undid the last move: G-NEW removed from the board." / "Adding launch to Waiting…" / "Added G-NEW · ASK 21 to Waiting." / "Launch not added: 4 fields need a fix." / "Syncing tower log…" / "Tower log synced — no new flights. 5 strips on the board." / "Demo reset — 5 strips back on the board." / "Window maximized to the desk." / "Window restored to windowed size." |
| CP-008 | Window states | Minimized bar: "Updraft — Launch queue (minimized)" + "Restore window". Closed panel: "Window closed." / "The board stays in this tab for the demo. Reopen it to keep working." / "Reopen Updraft". |
| CP-009 | About dialog | "Updraft 0.3 demo · Kinross Gliding Club"; h2 "About Updraft"; "Updraft keeps a gliding club's launch queue on paper flight strips, so the duty instructor can see every glider on the field at a glance and move it through Waiting, Grid, Airborne and Landed with one click."; "This is a local demo: sample data only, nothing leaves this browser, and the board resets when you reload."; "Illustrations and glider mark: self-made SVG for this demo."; button "Close about window". |
| CP-010 | Skip link | "Skip to the launch queue". |

## 6. Sections in order

| Order | Section | Priority | Job (one line) | Requirements |
|-------|---------|----------|----------------|--------------|
| 1 | Window title bar and menu bar | P1 | Real desktop chrome: app identity, document title, working window controls, and a menu bar whose items all act. | CP-001, VR-001, IX-001, IX-002, IX-003, IX-004, IX-005, IX-006, IX-007, IX-008, IX-009, ST-013, ST-014, ST-015, ST-016 |
| 2 | Toolbar | P1 | Find a strip, filter to one bay, log a flight, sync the tower log, reset the demo. | CP-002, VR-001, IX-010, IX-011, IX-012, IX-013, IX-014, ST-003, ST-010, ST-011 |
| 3 | Workspace head and Log a launch form | P1 | Name the screen, mark the data as sample, and add a launch to Waiting with real validation. | CP-003, CP-004, VR-005, IX-018, IX-019, ST-006, ST-007, ST-008, ST-009 |
| 4 | Four strip bays | P1 | The product doing its job: five colour-coded strips in Waiting, Grid, Airborne and Landed with one action each and designed empty states. | CP-005, CP-006, VR-002, VR-003, VR-004, IX-015, IX-016, IX-017, IX-021, IX-022, ST-001, ST-002, ST-004, ST-005 |
| 5 | Status bar | P2 | Keep the demo honest and announce the result of every action. | CP-007, VR-008, ST-011 |
| 6 | Minimized, closed and About states | P2 | Make the window controls and Help menu real, not decorative. | CP-008, CP-009, VR-009, VR-010, ST-013, ST-014, ST-015, ST-016 |

If only P1 ships, the app is complete for the launch marshal: a real window, a working menu bar and toolbar, a launch form, and four bays whose strips move, file and undo.

## 7. States

| ST ID | Part | State | What the person sees | Copy |
|-------|------|-------|----------------------|------|
| ST-001 | Airborne bay (list) | Empty, default on load | Dashed panel with the self-made glider illustration, heading, body and one button. | "No gliders airborne." / "Move a strip to Grid, then press Launch." / "Show Waiting bay" |
| ST-002 | Waiting, Grid and Landed bays (lists) | Empty, reachable | Same designed panel, bay-specific copy and one button; Landed empties after both landed strips are filed, Grid after G-BTX moves on, Waiting after both waiting strips move on. | "No gliders waiting." / "No flights landed yet." / "Nothing on the grid." + body + button (CP-006) |
| ST-003 | Board (search) | Empty, no match anywhere | Bays hidden; self-made strip-and-magnifier illustration, heading, body and "Clear search". | "No flights match “zzz”." / CP-006 body / "Clear search" |
| ST-004 | One bay (search) | Empty in one bay while other bays match | That bay shows a search-specific empty panel; matches stay visible in the other bays. | "No match in Waiting." / "No strip in Waiting matches “mia”. Clear the search to see the rest." / "Clear search" |
| ST-005 | One bay (view filter) | Filtered to a bay | Only that bay is shown (toolbar button pressed, View menu item checked); if it has no strips its empty state shows. | "Showing Airborne bay only." |
| ST-006 | Log a launch form | Error: fields invalid | Summary alert above the row, inline error under each invalid field, red outline on the field, focus on the first invalid field. | CP-004 field errors and summaries |
| ST-007 | Form and Sync buttons | Busy / disabled | "Add to waiting" becomes "Adding…" and is disabled for 420ms; "Sync tower log" becomes "Syncing…" with a spinner and is disabled for 720ms; submit and sync ignore clicks while either is running. | "Adding…" / "Syncing…" |
| ST-008 | Log a launch form | Success | Form clears (pilot, registration, glider type; launch type back to Winch and time to 10:45), ST-016 slides into Waiting with the stamp animation, counts and sub update, focus returns to Pilot name. | "Added G-NEW · ASK 21 to Waiting." |
| ST-009 | Log a launch form | Error: registration duplicate or too short | Inline registration error + summary "One field needs a fix..."; focus on Glider registration. | CP-004 errors |
| ST-010 | Board (sync list) | Loading | Every bay list hidden, three skeleton strips per bay (12 total), `aria-busy="true"`, spinner in the button. | "Syncing tower log…" |
| ST-011 | Board (sync list) | Success | Skeleton strips removed, the five strips return, focus returns to the Sync button, status line confirms. | "Tower log synced — no new flights. 5 strips on the board." |
| ST-012 | Edit > Undo last move | Disabled before any move | Menu item is muted with `aria-disabled="true"`; clicking it changes nothing. Enabled after a move, filing or logging a flight. | "Undo last move" |
| ST-013 | Window | Minimized | Window hidden; navy mini bar on the desk with "Updraft — Launch queue (minimized)" and a butter "Restore window" button; focus on it. | CP-008 |
| ST-014 | Window | Maximized | Window stretches to the full desk width with no radius; control label switches to "Restore window size" and `aria-pressed="true"`. | "Window maximized to the desk." |
| ST-015 | Window | Closed | Window hidden; navy panel "Window closed." with "Reopen Updraft"; focus on it. | CP-008 |
| ST-016 | About dialog | Open / closed | Native modal with glider art and copy; focus moves to "Close about window"; button, Esc or backdrop closes and returns focus to Help. | CP-009 |
| ST-017 | Board list | Error | n/a: the board lives in memory with no request, so a list-level error cannot occur; entry errors are ST-006 and ST-009 and the only wait is the local sync (ST-010). | n/a |
| ST-018 | Board | Loading on first load | n/a: the sample board renders immediately with no wait; loading exists only for the local sync (ST-010) and form save (ST-007). | n/a |

## 8. Interactions

| IX ID | Control label | Action | Trigger | Visible result | Keyboard / touch |
|-------|---------------|--------|---------|----------------|------------------|
| IX-001 | Minimize window | Minimize the app window | Click `#win-min` | Window hides, mini bar shows, focus moves to "Restore window"; restoring returns focus to Minimize window. | Native button, 44x44. |
| IX-002 | Maximize window / Restore window size | Toggle window size | Click `#win-max` | Window fills the desk; `aria-pressed` and label toggle; status says maximized or restored; focus stays on the control. | Native button, 44x44. |
| IX-003 | Close window / Reopen Updraft | Close and reopen the app window | Click close control or File > Close window; click Reopen Updraft | Window hides, closed panel shows, focus moves to Reopen; reopening restores the window and focus to Close window. | Native buttons, 44x44; Esc does not trap focus. |
| IX-004 | File, Edit, View, Help | Open menu dropdown | Click or ArrowDown/ArrowUp on a menu bar button | Dropdown opens under the button; `aria-expanded="true"`; only one menu open; Esc closes and returns focus; click outside closes; ArrowDown/Up cycles items. | Role menubar/menuitem/menu; 44px rows. |
| IX-005 | Log a flight / Sync tower log / Close window (File menu) | Run the file command | Click item in File menu | Same result as the toolbar or window control; menu closes; focus goes to Pilot name, Sync button or Reopen Updraft. | Role menuitem, 44px rows; Esc closes. |
| IX-006 | Undo last move (Edit menu) | Undo the last strip move, filing or logged flight | Click item in Edit menu | Board returns to the snapshot before that action; status names the strip and bay; focus goes to the restored strip's action button (or Waiting heading); item is `aria-disabled="true"` when history is empty. | Role menuitem with aria-disabled; 44px row. |
| IX-007 | Clear search and filter (Edit menu) | Clear search text and show all bays | Click item in Edit menu | Search empties, filter returns to All bays, all four bays show, focus moves to search, status confirms. | Role menuitem, 44px row. |
| IX-008 | Show all bays / Waiting only / Grid only / Airborne only / Landed only (View menu) | Set the bay filter | Click item in View menu | Toolbar view button and menu check mark match the new filter; status says which bays show; focus moves to the matching toolbar button. | Role menuitemradio with aria-checked; 44px rows. |
| IX-009 | About Updraft / Close about window (Help menu, dialog) | Open and close About | Click item in Help menu; click Close about window, press Esc, or click the backdrop | Modal dialog opens with focus on Close about window; closing returns focus to Help. | Native dialog; Esc closes; 44px button. |
| IX-010 | Find pilot, glider or strip (search) | Filter strips live across bays | Type in `#search` | Strips filter by id, registration, glider, pilot, kind, launch type, time or bay; bay counts follow; status says how many match; zero matches anywhere shows the board-empty state; clearing restores. | Text input, 44px; `type="search"`. |
| IX-011 | All bays / Waiting / Grid / Airborne / Landed (toolbar) | Filter visible bays | Click `.view-btn` | Only the chosen bay shows (or all four); pressed button turns navy; status says "Showing ...". | Native buttons, 44x44; aria-pressed. |
| IX-012 | Log a flight (toolbar) | Jump to the launch form | Click `#log-flight-btn` | Focus moves to Pilot name and status says "Log a flight: enter the pilot's name.". | Native button, 44px. |
| IX-013 | Sync tower log (toolbar) | Check the tower log with a visible loading state | Click `#sync-btn` | Button says "Syncing…", disabled, spinner runs; bays show 12 skeleton strips with `aria-busy="true"`; after 720ms strips return, focus returns to Sync, status confirms no new flights. | Native button, 44px; disabled while running. |
| IX-014 | Reset demo (toolbar) | Restore the sample board | Click `#reset-btn` | Five initial strips return, search and filter reset, undo history clears, filed count resets, status confirms. | Native button, 44px. |
| IX-015 | Move to grid / Launch / Land / File strip (strip action) | Move the strip one bay forward or file it | Click the strip's action button | Strip moves Waiting → Grid → Airborne → Landed and takes that bay's paper colour; counters, sub, strip count and status update; focus lands on the moved strip's new action ("Launch", "Land", "File strip") or the Landed heading when filed; a one-bay filter follows the strip to its new bay. | Native button, 44x44 full strip width. |
| IX-016 | Show Waiting bay / Show Airborne bay / Log a flight / Clear search (bay empty buttons) | Recover from an empty bay | Click the button inside a bay empty state | Sets the matching filter (and focus on its toolbar button), focuses Pilot name, or clears the search; status confirms. | Native button, 44px. |
| IX-017 | Clear search (board empty) | Clear the search | Click `#clear-search-btn` | Search empties, bays return, focus moves to search, status says "Search cleared.". | Native button, 44px. |
| IX-018 | Add to waiting (form submit) | Validate and add a flight to Waiting | Submit the form | Invalid: summary alert + inline errors, aria-invalid, focus first invalid. Valid: "Adding…" disabled 420ms, then ST-016 joins Waiting with the stamp animation, form clears, counts update, focus returns to Pilot name. | Native submit, 44px; Enter submits. |
| IX-019 | Pilot name, Glider registration, Glider type, Launch type, Time | Enter launch details | Type or select | Typing clears that field's error and the summary when no field errors remain; registration is upper-cased; launch type offers Winch / Aero tow; time defaults to 10:45. | Native inputs and select, 44px; labelled. |
| IX-020 | Skip to the launch queue | Jump to the main workspace | Click skip link or press Enter on it | Focus moves to `#main` and the hash becomes `#main`. | Standard skip link, visible on focus. |
| IX-021 | Strip action while a one-bay filter hides the target | Follow the strip | Click a strip action while filtered to another bay | Filter switches to the bay that received the strip so the arrival is visible; status still names the move. | Same as IX-015. |
| IX-022 | Undo after logging a flight | Remove the newly logged strip | Edit > Undo last move after adding | ST-016 leaves the board, counts and strip count return, status says the strip was removed. | Same as IX-006. |

## 9. Requirements

### Visual (VR)

| ID | Priority | Requirement |
|----|----------|-------------|
| VR-001 | P1 | The app lives in a real desktop window (max 1180px) on a dark slate desk with a subtle dot pattern: 48px title bar with self-made glider mark, wordmark, document title, organisation line and three dot window controls; 44px menu bar; toolbar; status bar. No website sidebar or marketing chrome. |
| VR-002 | P1 | Four strip bays sit side by side at 1440px (Waiting, Grid, Airborne, Landed), each with a 20px uppercase Barlow Condensed heading, a count chip and a 4px colour rail; they wrap to 2x2 at 720px layout and stack at 360px. |
| VR-003 | P1 | Strips are paper cards with bay colour (white Waiting, butter Grid, sky Airborne, mint Landed), ink text, a dotted perforated top edge, 1px edge, soft shadow, 13px mono meta line, 20px uppercase callsign with glider, 13px pilot line and one full-width navy 44px action. |
| VR-004 | P1 | Self-made SVG art, credited: a 168px-wide glider climbing on the tow line in the Airborne empty state, a 168px strip-stack-and-magnifier drawing in the board search empty state, and the glider again in the About dialog; all have role img and title/desc. |
| VR-005 | P1 | Type: Barlow Condensed 600/700 for window title, wordmark, h1, h2, bay names and callsigns; IBM Plex Sans 400/600 for UI, pilot lines, buttons and body at 13px; JetBrains Mono 500 for times, ids, tags, labels and status bar at 11-13px. h1 is 24px at 360 and 30px at 640px+. No Inter-only, no serif. |
| VR-006 | P1 | Motion: window rise 320ms ease-out, strip slide/stamp 220ms stamp easing on moves and new flights, skeleton pulse and spinner only while syncing, dialog rise 220ms; reduced motion turns every animation and transition off. |
| VR-007 | P1 | Every control has hover, active, disabled and 3px focus-visible states; focus ring is navy on light surfaces and butter on the dark desk note; disabled controls use chrome fill with muted ink. |
| VR-008 | P2 | Status bar: chrome bar with 11px mono text, left demo line, middle live message in ink, right "Filed today" counter; wraps without overflow at 360px. |
| VR-009 | P2 | About dialog: native modal, max 448px wide, white, 20px padding, 208px art, copy, credit and a primary "Close about window"; dark backdrop. |
| VR-010 | P2 | Minimized and closed states are navy desk notes (max 1180px) with a butter button and light text on the dark desk. |
| VR-011 | P2 | At 360px the window fills the width with 8px desk padding, bays stack, the form uses two columns, the toolbar wraps and nothing scrolls sideways; at 200% zoom the bays wrap and no text clips or leaves the viewport. |

### Content (CP)

| ID | Priority | Requirement |
|----|----------|-------------|
| CP-001 | P1 | Title bar and menu bar copy is exactly CP-001: wordmark, long and short titles, organisation, three window control names, four menus and eleven menu items. |
| CP-002 | P1 | Toolbar copy is exactly CP-002: search label and placeholder, five view buttons and three actions with "Syncing…" as the busy label. |
| CP-003 | P1 | Workspace head copy is exactly CP-003: h1 "Today's launch queue", the computed sub line and the "Sample data" tag. |
| CP-004 | P1 | Form copy is exactly CP-004: heading, hint, five labels, three placeholders, two select options, submit and busy labels, six field errors and both summaries. |
| CP-005 | P1 | Bay and strip copy is exactly CP-005 for the five sample strips, including times, strip ids, launch tags, callsigns, gliders, pilots, kinds and the four action labels; new flights use the next strip id and "Logged at the desk". |
| CP-006 | P1 | Empty-state copy is exactly CP-006 for the four bays, the per-bay search state and the board search state, each with its one button. |
| CP-007 | P2 | Status bar copy is exactly CP-007, starting "Ready. Board shows 5 strips." and using the listed messages; counts are computed, never hardcoded. |
| CP-008 | P2 | Window state copy is exactly CP-008 for the minimized bar and closed panel. |
| CP-009 | P2 | About dialog copy is exactly CP-009 including version line, paragraphs, self-made SVG credit and button. |
| CP-010 | P2 | Skip link copy is "Skip to the launch queue". |

### Interaction (IX)

| ID | Priority | Requirement |
|----|----------|-------------|
| IX-001 | P1 | Minimize hides the window, shows the mini bar and moves focus to Restore window; restoring returns focus to Minimize window. |
| IX-002 | P1 | Maximize toggles the maximized class, aria-pressed and label ("Maximize window" / "Restore window size") and sets the matching status message. |
| IX-003 | P1 | Close hides the window and shows the closed panel with focus on Reopen Updraft; Reopen restores the window with focus on Close window. |
| IX-004 | P1 | Menu bar buttons toggle their dropdowns with aria-expanded, close each other, close on Esc and outside click, and support ArrowDown/Up opening and cycling. |
| IX-005 | P1 | File menu items run Log a flight (focus Pilot name), Sync tower log, and Close window. |
| IX-006 | P1 | Edit > Undo last move restores the board snapshot before the last move, filing or logged flight, sets a specific status, moves focus to the restored strip's action, and is aria-disabled when history is empty. |
| IX-007 | P1 | Edit > Clear search and filter resets search and view, focuses search and sets the status. |
| IX-008 | P1 | View menu commands set the bay filter, sync the toolbar buttons and menu checks, set the status and focus the toolbar button. |
| IX-009 | P1 | Help > About Updraft opens the modal with focus on Close about window; button, Esc and backdrop close it and return focus to Help. |
| IX-010 | P1 | The search input filters strips live across bays, updates counts and status, shows the board-empty state on zero matches, and clearing restores the board. |
| IX-011 | P1 | The five toolbar view buttons show all or one bay with aria-pressed and a status message. |
| IX-012 | P1 | Toolbar Log a flight focuses Pilot name and sets the status. |
| IX-013 | P1 | Sync tower log shows "Syncing…", disabled button and spinner, 12 skeleton strips and aria-busy for 720ms, then restores the board with a success status and focus on Sync. |
| IX-014 | P1 | Reset demo restores the five initial strips, resets search, filter, undo history and filed count, and sets the reset status. |
| IX-015 | P1 | Each strip action moves the strip one bay forward or files it, changes its paper colour, updates counts, sub, strip count and status, and moves focus to the new action or Landed heading. |
| IX-016 | P1 | Bay empty buttons set the matching view filter (focusing its toolbar button), focus Pilot name, or clear the search. |
| IX-017 | P1 | Board empty Clear search empties the search, restores the bays, focuses search and sets the status. |
| IX-018 | P1 | Form submit validates, shows summary and inline errors and focuses the first invalid field; a valid submit shows "Adding…" disabled for 420ms, adds ST-016 to Waiting with the stamp animation, clears the form, updates counts and returns focus to Pilot name. |
| IX-019 | P1 | Typing clears that field's error and the summary when none remain; registration is upper-cased; launch type options are Winch and Aero tow; time defaults to 10:45. |
| IX-020 | P1 | The skip link moves focus to #main. |
| IX-021 | P1 | A strip action taken while a one-bay filter hides the target switches the filter to the target bay so the arrival is visible. |
| IX-022 | P2 | Undo after logging a flight removes the new strip and sets the removal status. |

### States (ST)

| ID | Priority | Requirement |
|----|----------|-------------|
| ST-001 | P1 | Airborne bay shows its designed empty state with illustration on load. |
| ST-002 | P1 | Waiting, Grid and Landed bays each show their designed empty state when emptied, with bay-specific copy and one button. |
| ST-003 | P1 | A search with no matches anywhere shows the board-empty state with query echo and Clear search. |
| ST-004 | P1 | A bay with no search matches while other bays match shows its per-bay search empty state. |
| ST-005 | P1 | A view filter on an empty bay shows that bay's empty state. |
| ST-006 | P1 | Invalid form submit shows the summary, field errors, aria-invalid and focus on the first invalid field. |
| ST-007 | P1 | Form submit and Sync buttons show busy, disabled states while working and ignore clicks. |
| ST-008 | P1 | A valid form submit clears the form, adds the strip with stamp animation, updates counts and returns focus to Pilot name. |
| ST-009 | P1 | Duplicate and short registrations show the specific registration errors. |
| ST-010 | P1 | Sync shows skeleton strips, aria-busy and spinner while loading. |
| ST-011 | P1 | Sync completion restores the strips, clears aria-busy and shows the success status. |
| ST-012 | P1 | Undo last move is aria-disabled before any move and enabled after. |
| ST-013 | P2 | Minimized state shows the mini bar and Restore window. |
| ST-014 | P2 | Maximized state fills the desk and relabels the control. |
| ST-015 | P2 | Closed state shows the closed panel and Reopen Updraft. |
| ST-016 | P2 | About dialog opens modally and closes by button, Esc or backdrop with focus return. |
| ST-017 | P2 | List error state is n/a: in-memory board, no request can fail. |
| ST-018 | P2 | First-load list loading is n/a: the sample board renders immediately. |

## 10. Success checks (measurable)

- [ ] Text contrast is at least 4.5:1 against its background (3:1 for text 24px+ or 19px+ bold).
- [ ] No sideways scroll at 360px wide (and at 1440px wide).
- [ ] Every tap target is at least 44x44px at 360px wide.
- [ ] Empty and error states are shown and readable.
- [ ] Text stays readable at 200% zoom; no clipped or hidden text.
- [ ] App screens: every visible control changes what its label says, and using every control once leaves none dead.
- [ ] App screens: every list, table and form reaches its empty, loading, error, disabled and success states.
- [ ] App screens: the first viewport shows the real working task; chrome fits the app type and no row of 3+ big stat cards is the main content.
- [ ] At 360x800 the first strip's "Move to grid" button sits inside the first viewport (target: below y=800).
- [ ] Zero console errors, zero failed requests, and reduced-motion mode leaves 0 elements with motion.
- [ ] Every strip moves through all four bays and files; Undo restores it; the filed count follows.

## 11. Open taste gaps

None.

## 12. Out of scope

- Real club data, accounts, persistence or a network tower log; the five strips are sample content and reset on reload.
- Pilot or glider records, flight times, scoring, task setting and launch billing.
- Drag and drop of strips; every move is a button.
- A mobile layout designed for a phone app; 360px is only the kit's narrow-window floor.
- More than one window, tabs, or real OS-level window management.
