# Design: Examples Gallery proof sheet

> Design ID: 001 | Slug: examples-gallery | Status: clarified | Date: 2026-12-30
> Flow: `design.md` -> `clarify` -> `direction.md` + `tokens.css` -> `tasks.md` -> `checklist.md` -> implement -> `review.md`
> This file says WHAT and WHY. No tech choices: no hex colors, no font names, no frameworks, no CSS libraries.

## 1. One-line brief

- Surface: landing page.
- Brief: a single gallery page that introduces the four working Design Kit examples by app type, shows each one as a large fresh preview with its measured review result, and opens each live demo in one click.

## 2. Who it is for

- Primary person: a developer or designer who has opened the repo or the hosted site and wants to see what a full Design Kit run produces before reading the flow files.
- What they already know: they know the kit has a flow (brief, references, tokens, tasks, review) and that the examples are one per app type.
- What they need to understand in 10 seconds: there are four working examples, one website, one web app, one desktop app and one mobile app; each preview is the real build; each opens live in one click; each carries measured numbers; the before page is the unchecked draft for comparison.
- Context and device (likely phone or desktop, state of mind): desktop for judging the screens, phone for a quick look; the visitor is comparing examples and deciding which one to open first. The page replaces the old hand-written list of links, which was plain and outside the kit.

## 3. The feeling, in plain words

- A printer's proof sheet pinned to a wall: cool paper ground, black rules, small crop marks at every plate corner, a process-magenta plate number and kicker, a cyan-magenta-yellow registration mark on the sheet docket.
- The work leads: each example sits huge in a white mat like a print on the sheet, with a compact catalogue record underneath (name, one line, a color bar pulled from that example's own palette, three measured check rows, one ink button).
- Printed evidence, not marketing: numbers are set like a record table with small mono labels, the filter row is a strip of rectangular office tickets with the active one filled solid ink, and the rejected draft is stamped FAIL on a black band at the end.

## 4. Real references (2 to 3, never invented)

| # | Reference (name + URL or exact product) | What is borrowed (layout / type / color / motion) | Why it fits this product | Do not take |
|---|------------------------------------------|---------------------------------------------------|--------------------------|-------------|
| 1 | Typewolf (https://www.typewolf.com) | Layout: each site preview sits in a thick white mat on a tinted ground, with a compact caption line directly under the picture and the site name as the first caption line. | The gallery's product is four working builds. A white mat separates each screenshot from the paper ground and makes it the largest object on the sheet without drawing a browser bar or window frame around it, so each example keeps its own real chrome. | No long scrolling feed of dozens of sites, no serif page chrome, no ads or bookmark columns. |
| 2 | Fonts In Use (https://www.fontsinuse.com) | Layout and type: a work-first catalogue with a ruled header, category counts printed next to the filters, and dense small metadata rows beside the work. | A four-item catalogue needs to say how many items sit in each type and print the measured record of each example; compact mono labels and typed counts let the previews dominate while the facts read like a catalogue entry. | No multi-column masonry of small thumbnails, no long tag cloud, no serif type, no login or submission controls. |
| 3 | Godly (https://godly.website) | Interaction and layout: one row of type filters across the top of the grid, the selected filter filled solid black with white text and the rest flat and unfilled. | Four examples split one per app type. A single filter row lets a visitor jump straight to one type, and a solid ink pressed state is clear at a glance without relying on color alone. | No rounded pill shapes, no dark page, no mixed-size masonry, no sponsored tiles. |

## 5. Content

| CP ID | Where | Copy |
|-------|-------|------|
| CP-001 | Document title, meta description, hero h1 | Title: "Design Kit examples — proof sheet". Meta: "Four working examples built with Design Kit: a website, a web app, a desktop app and a mobile app. Each opens as a live demo with its Chromium preview and measured checks." h1: "Four working examples on one proof sheet." |
| CP-002 | Hero lede | "Each example below went through the Design Kit flow: a written brief, named references, tokens, tasks and a measured review in Chromium. Open a demo to use the page or app itself." |
| CP-003 | Masthead, skip link | Brand: "Design Kit" + "Proof sheet". Nav: "Examples", "Before the kit", "GitHub repo". Skip link: "Skip to the examples". Kicker: "Design Kit · Example proof sheet". |
| CP-004 | Docket (sheet details) | "Sheet details". Rows: Plates "01–04"; App types "Website, web app, desktop app, mobile app"; Checks "Measured in Chromium by examples/verify-app.mjs"; Built with "Design Kit v0.3.0". |
| CP-005 | Filter bar | Group label: "Filter by type". Buttons: "Show all (4)", "Show website (1)", "Show web app (1)", "Show desktop app (1)", "Show mobile app (1)". Status starts "Showing 4 of 4 examples." and becomes e.g. "Showing 1 of 4 examples: Paper Spoon, website." |
| CP-006 | Plate meta | "Plate 01" / "Plate 02" / "Plate 03" / "Plate 04"; tags "Website", "Web app", "Desktop app", "Mobile app"; sizes "Preview 1440×900" (three) and "Preview 390×844" (Wren). |
| CP-007 | Plate names and plain lines | **Paper Spoon** (Website): "A recipe box landing page that sets a stained handwritten card beside the typed recipe and lets you fix the scanned word in one tap." **Settle** (Web app): "An invoice desk for a design studio that turns the inbox into one ledger line per bill and approves a bill with one click." **Updraft** (Desktop app): "A gliding club launch queue that puts each flight on a color-coded paper strip and moves it across four bays with one click." **Wren** (Mobile app): "A phone bird log that saves a sighting in three taps and stamps each species onto a hand-drawn life list." |
| CP-008 | Measured check rows | Paper Spoon: "5.71:1 lowest · 0 of 73 text nodes fail" / "0 of 19 fail · smallest 57×44" / "PASS · 0 slop findings". Settle: "5.11:1 lowest · 0 of 69 text nodes fail" / "0 of 24 fail · smallest 59×44" / "PASS · 0 slop findings". Updraft: "5.55:1 lowest · 0 fail at 360 and 1440" / "0 of 29 fail · smallest 44×44" / "PASS · 0 slop findings". Wren: "5.71:1 lowest · 0 of 27 text nodes fail" / "0 of 8 fail · smallest 111×44" / "PASS · 0 slop findings". Labels: Contrast, Tap targets, Review. |
| CP-009 | Figure captions, color bar caption | Captions: "Paper Spoon at 1440×900 · Chromium screenshot of the reviewed build", "Settle at 1440×900 · …", "Updraft at 1440×900 · …", "Wren at 390×844 · …". Under each bar: "Color bar from the example's tokens.css". |
| CP-010 | Plate links and before link | "Open Paper Spoon demo", "Open Settle demo", "Open Updraft demo", "Open Wren demo", "Open the before page" (each followed by a decorative arrow). |
| CP-011 | Before band | Kicker: "Before the kit". Headline: "The unchecked before page: Paper Spoon's sloppy first draft." Paragraph: "Kept for comparison, the before page has the gradient hero, emoji icon cards, invented stats and Inter-only type. The kit's review fails it on 19 critical and 3 high findings, with all 12 rules in the first slop family hit." Verdict box: "FAIL", "19 critical · 3 high findings", "12 of 12 S-01–S-12 rules hit", "Contrast 1:1 · 27 of 63 text nodes fail". |
| CP-012 | Footer | "Design Kit"; "v0.3.0 · MIT license · Built with the kit's own flow."; links "GitHub repo", "Examples", "Before the kit"; colophon: "Self-contained: fonts, styles, script and previews load from this folder, with no network requests at run time." |
| CP-013 | Image alts, color bar names, registration label | Alts describe each preview's real content (for example "Paper Spoon landing page: cobalt hero with the handwritten Sunday Sauce card beside the typed recipe, and a butter-yellow cook-mode band below."). Color bars: "Paper Spoon color bar: cobalt, butter yellow, paper, ink, red" and the same pattern for Settle, Updraft, Wren. Registration SVG: "Print registration mark: cyan, magenta and yellow circles over a black crosshair". |
| CP-014 | Repo links | Visible label "GitHub repo"; accessible name "Design Kit on GitHub (opens in a new tab)" on both repo links. |

## 6. Sections in order

| Order | Section | Priority | Job (one line) | Requirements |
|-------|---------|----------|----------------|--------------|
| 1 | Masthead: brand, proof-sheet tag, nav | P1 | Say who this is and reach the plates, the before page and the repo. | CP-003, CP-014, VR-001, VR-002, IX-003, IX-005 |
| 2 | Hero: kicker, h1, lede, docket | P1 | State the page's one idea and what the four plates are; print the sheet details and registration mark. | CP-001, CP-002, CP-004, VR-001, VR-002, VR-005 |
| 3 | Filter bar: title, type filters, status | P1 | Let a visitor narrow the sheet to one app type and say what is shown. | CP-005, VR-007, IX-002, ST-001, ST-002, ST-003, ST-004, ST-005 |
| 4 | Four proof plates: Paper Spoon, Settle, Updraft, Wren | P1 | Show each example large with name, type, one line, color bar, measured checks and a live demo link. | CP-006, CP-007, CP-008, CP-009, CP-010, CP-013, VR-003, VR-004, VR-007, VR-009, IX-001, IX-006, ST-006 |
| 5 | Before band: rejected draft copy and FAIL verdict | P2 | Link the unchecked before page and print why it fails. | CP-011, VR-006, IX-005, ST-007 |
| 6 | Footer: brand, nav, colophon | P2 | Repeat the repo and before links and state that the page is self-contained. | CP-012, VR-002, VR-008, IX-003, IX-004, IX-005 |

## 7. States

| ST ID | Part | State | What the person sees | Copy |
|-------|------|-------|----------------------|------|
| ST-001 | Filter bar | default | All four plates visible; "Show all (4)" filled ink; status line under the bar. | "Showing 4 of 4 examples." |
| ST-002 | Filter bar | filtered (website, web app, desktop app, mobile app) | Only the matching plate visible; its button filled ink; the other three plates hidden; status names the plate and type. | "Showing 1 of 4 examples: Paper Spoon, website." (and matching lines for Settle, Updraft, Wren) |
| ST-003 | Filter bar | reset | "Show all (4)" restores four plates and the default status. | "Showing 4 of 4 examples." |
| ST-004 | Filter bar | empty | n/a: every filter button matches at least one plate (4 for All, 1 for each type), so no empty result can occur. | n/a |
| ST-005 | Filter bar | loading / error / disabled | n/a: filtering toggles hidden plates in local DOM synchronously; there is no request, no wait and no disabled control. | n/a |
| ST-006 | Plate previews | images loaded / error | Four local PNGs load at fixed dimensions with real alt text; a broken-image state is n/a because the files ship inside the gallery folder and links are audited by `interactions.mjs`. | Alt text on each image |
| ST-007 | Before and repo links | local / hosted | Links point to the owner's hosted layout (`../../before/`, `../potluck/` and so on) and to the GitHub repo; the page itself shows no request or error state. Local hrefs are exact; click-through works on the host, not on a `file://` clone. | Labels in CP-010 and CP-014 |

## 8. Interactions

| IX ID | Control label | Action | Trigger | Visible result | Keyboard / touch |
|-------|---------------|--------|---------|----------------|------------------|
| IX-001 | Open Paper Spoon demo / Open Settle demo / Open Updraft demo / Open Wren demo | Go to that example's live demo | Click or tap the plate's ink button | Browser navigates to `../potluck/`, `../settle/`, `../updraft/` or `../wren/` | Native link; Enter opens; 48px target |
| IX-002 | Show all (4) / Show website (1) / Show web app (1) / Show desktop app (1) / Show mobile app (1) | Show plates of one app type or all four | Click, tap, Enter or Space on a filter button | Matching plates show, others get `hidden` (display none); pressed button becomes solid ink with `aria-pressed="true"`; status line updates with polite announcement | Native button; Tab focus ring 3px magenta on paper, Enter/Space work; 44px high |
| IX-003 | Examples | Jump to the plates section | Click or tap "Examples" in the header or footer | Page scrolls to `#examples` | Native anchor; target exists |
| IX-004 | Skip to the examples / Design Kit | Skip the header / return to top | Click, tap or focus + Enter | Skip link slides into view on focus, then jumps to `#main`; brand goes to `#top` | Skip link is the first Tab stop; visible 3px focus ring |
| IX-005 | Before the kit / Open the before page / GitHub repo | Open the unchecked before page or the repository | Click or tap | Header and footer "Before the kit" and the before button go to `../../before/`; repo links open `https://github.com/Nom-nom-hub/design-kit` in a new tab | Native links; repo links have `rel="noopener noreferrer"` and a "(opens in a new tab)" name; 44px+ targets |
| IX-006 | Hover and focus states on links, filters and CTAs | Show that a control is live | Pointer hover or keyboard focus | CTA turns magenta with white text and its arrow shifts 3px; nav and footer links turn magenta with an underline; focus shows a 3px outline with 2px offset (yellow on the ink band); transitions run 140ms and stop under reduced motion | `:focus-visible` on every link and button |

## 9. Requirements

### Visual (VR)

| ID | Priority | Requirement |
|----|----------|-------------|
| VR-001 | P1 | Page is a landing page (`data-app-type="landing"`) with the proof-sheet look: cool paper ground, ink rules, process-magenta accents, crop marks and an ink band; no fake browser or window chrome. |
| VR-002 | P1 | Three self-hosted families only: Syne 700/800 display, Instrument Sans 400/500/600 body, Space Mono 400/700 labels; Inter is not loaded. |
| VR-003 | P1 | Four preview plates in order: Paper Spoon, Settle, Updraft, Wren. Paper Spoon, Settle and Updraft show Chromium previews at 1440×900 full width in white mats; Wren shows its 390×844 phone preview at native size in a 414px portrait plate beside its record. |
| VR-004 | P1 | Every plate prints: plate number, type tag, preview size, name, one plain line, a five-swatch color bar from that example's tokens, three measured check rows and one ink demo button. |
| VR-005 | P2 | Docket prints sheet details (plates 01–04, app types, checks source, kit version) beside a 84px cyan-magenta-yellow registration SVG on wide screens; on phone the docket hides because its facts repeat in plate meta, lede and footer. |
| VR-006 | P2 | Before band is an ink full-width band with headline, one paragraph, an on-ink button and a bordered FAIL verdict box carrying the before review's real numbers. |
| VR-007 | P1 | Responsive layout: single column at 360px; single column at 1000px and below; 1280px max width with clamp gutter at 1440; no horizontal scroll at 360 or 1440. |
| VR-008 | P2 | Text contrast is at least 4.5:1 everywhere (lowest pair process magenta `#C2005F` on paper `#EEF1ED` at 5.33:1); focus rings are 3px with 2px offset and at least 3:1 against their ground. |
| VR-009 | P2 | Flat printed surfaces: no gradients, no blur, no drop shadows, no rounded pills; crop marks at the four corners of every plate; color bars separated by 1px white hairlines inside a hairline frame. |

### Content (CP)

| ID | Priority | Requirement |
|----|----------|-------------|
| CP-001 | P1 | Title, meta description and one h1: "Four working examples on one proof sheet." |
| CP-002 | P1 | Lede tells the real flow and the action: each example went through the flow and a Chromium review; open a demo to use it. |
| CP-003 | P1 | Masthead labels: "Design Kit", "Proof sheet", nav "Examples", "Before the kit", "GitHub repo"; skip link "Skip to the examples". |
| CP-004 | P1 | Docket copy lists plates 01–04, the four app types, the Chromium checks source and Design Kit v0.3.0. |
| CP-005 | P1 | Filter labels name the action and the count: "Show all (4)", "Show website (1)", "Show web app (1)", "Show desktop app (1)", "Show mobile app (1)"; status line states what is shown. |
| CP-006 | P1 | Plate meta uses the real type names and preview sizes: Plate 01–04; Website, Web app, Desktop app, Mobile app; 1440×900 ×3 and 390×844 for Wren. |
| CP-007 | P1 | Plate names and plain lines match design.md CP-007 word for word; each line is one sentence saying what the example is. |
| CP-008 | P1 | Twelve check values match the four examples' measured JSON files and were re-run locally: contrast, tap targets, review PASS and 0 slop findings. |
| CP-009 | P2 | Figure captions name the example, its preview size and "Chromium screenshot of the reviewed build"; each color bar has the caption "Color bar from the example's tokens.css". |
| CP-010 | P1 | Every demo link and the before link names the destination: "Open Paper Spoon demo", "Open Settle demo", "Open Updraft demo", "Open Wren demo", "Open the before page". |
| CP-011 | P1 | Before band copy states what the before page is and prints the before review's real figures: 19 critical, 3 high, 12 of 12 S-01–S-12 rules hit, contrast 1:1 with 27 of 63 failing. |
| CP-012 | P2 | Footer states Design Kit, v0.3.0, MIT license, repeats the three links and the self-contained colophon. |
| CP-013 | P1 | Every image has specific alt text; each color bar has an accessible name with its five color names; the registration SVG has an accessible name. |
| CP-014 | P2 | Both repo links show "GitHub repo" and carry the accessible name "Design Kit on GitHub (opens in a new tab)". |

### Interaction (IX)

| ID | Priority | Requirement |
|----|----------|-------------|
| IX-001 | P1 | Four demo links are plain relative anchors: `../potluck/`, `../settle/`, `../updraft/`, `../wren/`; no leading slash, no absolute host. |
| IX-002 | P1 | Five filter buttons show and hide plates by `data-type`, set `aria-pressed`, and update `#filter-status` (role status, polite); click and keyboard both work; 0 dead controls. |
| IX-003 | P1 | Header and footer "Examples" links jump to `#examples`, which exists. |
| IX-004 | P2 | Brand link goes to `#top`; the first Tab stop is a skip link to `#main` that appears on focus. |
| IX-005 | P1 | "Before the kit" and "Open the before page" link to `../../before/` (three links); repo links go to `https://github.com/Nom-nom-hub/design-kit` with `target="_blank"` and `rel="noopener noreferrer"` (two links). |
| IX-006 | P2 | Hover and focus states are visible on every link and button; motion is limited to 140ms color/arrow transitions and stops under reduced motion. |

### States (ST)

| ID | Priority | Requirement |
|----|----------|-------------|
| ST-001 | P1 | Default filter state shows all four plates with "Show all (4)" pressed and "Showing 4 of 4 examples." |
| ST-002 | P1 | Each type filter shows only its one plate, hides the other three with `hidden`, sets its own `aria-pressed="true"`, and prints the plate name and type in the status line. |
| ST-003 | P2 | "Show all (4)" restores four plates, the default pressed state and the default status. |
| ST-004 | P2 | Empty filter state is n/a: every button matches at least one plate, recorded in ST-004 in design.md. |
| ST-005 | P2 | Loading, error and disabled filter states are n/a: filtering is synchronous local DOM toggling with no request. |
| ST-006 | P1 | Four preview images load at exact natural sizes with specific alt text from local files; no image error state exists because files ship in the folder. |
| ST-007 | P2 | Link targets follow the owner's hosting layout; local clicks to hosted-only paths are not exercised, hrefs are audited exactly instead. |

## 10. Success checks (measurable)

- [ ] Text contrast is at least 4.5:1 against its background (3:1 for text 24px+ or 19px+ bold).
- [ ] No sideways scroll at 360px wide (and at 1440px wide).
- [ ] Every tap target is at least 44x44px at 360px wide.
- [ ] Empty and error states are shown and readable where they can occur; n/a states are explained.
- [ ] Text stays readable at 200% zoom; no clipped or hidden text.
- [ ] All 18 visible controls are live: 5 filters switch plates and status; 13 links have allowed hrefs, 0 placeholders, 0 missing anchors, 0 dead.
- [ ] Four previews load from `previews/` at 1440×900, 1440×900, 1440×900 and 390×844 with alt text of at least 40 characters.
- [ ] `index.html` hrefs include exactly `../potluck/`, `../settle/`, `../updraft/`, `../wren/` (one each), `../../before/` (three), `https://github.com/Nom-nom-hub/design-kit` (two); no leading slash, no `github.io`, no `href="#"`, no empty href.
- [ ] Filter results: `Show website (1)` → Paper Spoon; `Show web app (1)` → Settle; `Show desktop app (1)` → Updraft; `Show mobile app (1)` → Wren; each status line names the plate and type; keyboard Enter on a filter works; under reduced motion a filter click runs 0 animations.
- [ ] All 96 tokens in `tokens.css` are used; 0 undefined tokens; 0 raw hex, rgb or hsl values in `styles.css`, `index.html` and `app.js`.
- [ ] 0 slop findings across S-01 to S-24 (`S-19` to `S-24` n/a: landing page); 0 console errors; 0 elements with motion under reduced motion.

## 11. Open taste gaps

None. Clarified choices: Wren is shown as a portrait 390×844 preview (its real phone viewport) beside its record instead of a landscape 1440 screenshot, so the mobile example reads at phone size; the docket hides at 640px and below because its four facts repeat in the lede, plate meta and footer; the filters filter in place rather than jump to anchors.

## 12. Out of scope

- Detail pages per example, search, sorting or ranking.
- Live re-measurement in the browser: the check rows print the committed Chromium results from each example's `measurements.json`, re-run locally for this build.
- Any change to the four example designs or their flow files.
- Any change to `gh-pages`; the owner deploys the hosted copy.
- Network requests at run time: fonts, styles, script and previews are local files.
