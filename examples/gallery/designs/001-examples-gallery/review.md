# Review: Examples Gallery proof sheet

> Design folder: designs/001-examples-gallery | Verdict: PASS | Date: 2026-12-30
> Constitution: v3.0.0 | Surface: landing page
> Viewports: 360px, 1440px | Screenshots: review-360.png (360×5886), review-1440.png (1440×5952)
> Rule: FAIL if any CRITICAL or HIGH finding exists. Fix, then re-review until PASS.

## 1. Verdict

**PASS**: 0 critical, 0 high, 0 medium, 0 low. All 24 slop rules pass (S-19 to S-24 n/a: landing page), B-001 to B-005 pass, constitution v3.0.0 passes (40 of 40 rules), 25 of 25 checklist answers are Yes. Measured in Chromium 161.0.8219.4 (Playwright 1.66.1) on 2026-12-30 (`designs/001-examples-gallery/measurements.json`).

## 2. The bar to clear (constitution section 5)

Named idea from `direction.md` (B-001): *The gallery that prints the four working examples as numbered proof plates, each opening its live demo in one click.*

| Question | Answer (specific, with selector or measured evidence) | Result |
|----------|------------------------------------------------------|--------|
| What is the one thing you remember? | Four oversized working screens in white mats on a cool paper sheet, each numbered like a printer's proof with a solid magenta "Plate 0N", a five-swatch color bar pulled from that example's own `tokens.css`, and three rows of measured Chromium numbers; the Wren phone preview stands upright beside its record, and the rejected draft is stamped "FAIL" on the ink band. | Pass |
| Where does the page show the product doing its job? | The gallery's job is to show the four working examples and open them. `.plates` prints four Chromium `<img>` previews of the reviewed builds (`imageAudit` pass: `previews/paper-spoon-1440.png` 1440×900, `previews/settle-1440.png` 1440×900, `previews/updraft-1440.png` 1440×900, `previews/wren-390.png` 390×844). At 1440×900 the five filter buttons sit at y=554-598 and the Paper Spoon preview starts at y=738 (`img` 1160×725), in the first viewport. At 360×800 the filter row is in the first viewport (y=592-817) and the first preview starts at y=947, directly after the hero copy and filters. Clicking `[data-filter="web-app"]` leaves only the Settle plate visible and writes "Showing 1 of 4 examples: Settle, web app." into `#filter-status`; each plate's `a.cta[data-demo]` links straight to `../potluck/`, `../settle/`, `../updraft/` or `../wren/`; the before band's button links to `../../before/`. | Pass |

### References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait | Why it fits | Where it shows on screen | Result |
|---|------------------------------------------|----------------|-------------|--------------------------|--------|
| 1 | Typewolf (https://www.typewolf.com) | Layout: preview in a thick white mat on a tinted ground, compact caption directly under the picture, name as first caption line. | The gallery's product is four working builds; a white mat separates each screenshot from the paper ground and makes it the largest object without drawing fake browser or window chrome, so each example keeps its real chrome. | `.plate__figure` white fill, 2px ink frame, 10px mat; `figcaption` "Paper Spoon at 1440×900 · Chromium screenshot of the reviewed build" and the same pattern for the other three; `h3.plate__name` and `.plate__line` under the mat in `.plate__caption`; Wren mat 414px at native 390px preview width. | Pass |
| 2 | Fonts In Use (https://www.fontsinuse.com) | Layout and type: work-first catalogue with a ruled header, typed counts beside the filters, and dense small metadata rows next to the work. | A four-item catalogue must state how many items sit in each type and print each example's measured record; compact mono labels and typed counts let the previews hold the page while facts read like catalogue entries. | `.plates__bar` 3px ink top rule with "Examples", "Filter by type", counts (4, 1, 1, 1, 1) and status line; `.plate__meta` ("Plate 01", "Website", "Preview 1440×900"); `.checks` label/value rows; `.caption`; `.docket__list` rows; Space Mono 11-12px labels. | Pass |
| 3 | Godly (https://godly.website) | Interaction and layout: one row of type filters across the top of the grid, selected filter solid black with white text, the rest flat and unfilled. | Four examples split one per app type; one filter row jumps to a type, and a solid ink pressed state is readable at a glance without relying on color alone. | `.filters` row above the plates; unpressed `button.filter` white with 2px ink border; pressed `button.filter[aria-pressed="true"]` ink fill with on-ink text; counts inside each label; `#filter-status` line below. Rounded pill shape dropped to keep rectangular tickets and avoid S-12. | Pass |

All three borrowed traits are visible at 1440 and 360. Each reference site was opened and inspected before this table was written.

### Copy pass (B-005)

| Check | Evidence (quote the string and selector) | Result |
|-------|-------------------------------------------|--------|
| No lorem ipsum, filler, "coming soon" or placeholder names | `copySignals`: `loremHits: 0`, `placeholderNameHits: 0`; `slopSignals.fillerHits: 0`. Every visible line is about the examples (hero lede, four `.plate__line` sentences, check rows, before band). | Pass |
| Every button, tab and menu label names what really happens | 18 controls, `vagueControls: 0`: five filters "Show all (4)", "Show website (1)", "Show web app (1)", "Show desktop app (1)", "Show mobile app (1)" change the visible plates; "Open Paper Spoon demo", "Open Settle demo", "Open Updraft demo", "Open Wren demo" and "Open the before page" navigate; "Examples", "Before the kit", "GitHub repo", "Skip to the examples" name their destinations. | Pass |
| Every headline names one concrete thing | `h1` "Four working examples on one proof sheet."; `h2` "Examples"; `h3` "Paper Spoon", "Settle", "Updraft", "Wren"; `h2` "The unchecked before page: Paper Spoon's sloppy first draft." | Pass |
| Every number, price, count and claim is true, computed, or marked sample | Filter counts 4/1/1/1/1 and status counts come from the four `article.plate` nodes (`app.js`); 12 check values match the four examples' `measurements.json` and were re-run locally in Chromium 161.0.8219.4 with no difference; before verdict "19 critical · 3 high findings", "12 of 12 S-01–S-12 rules hit", "Contrast 1:1 · 27 of 63 text nodes fail" come from `examples/potluck/before/review.md` and the before measurements; "Design Kit v0.3.0" matches the kit version; preview sizes match image dimensions. No prices or invented figures. | Pass |

## 3. Measured checks

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none | none (360 vs 360) | none (1440 vs 1440) | Pass |
| Text contrast (lowest ratio) | >= 4.5:1 | 5.33:1, 0 of 92 fail | 5.33:1, 0 of 101 fail | Pass |
| Tap targets under 44x44px | 0 | 0 of 18 fail, smallest 82×44 | 0 of 18 fail, smallest 82×44 | Pass |
| 200% zoom: sideways scroll / clipped text | none | n/a | pass: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen | Pass |
| Console errors | 0 | 0 | 0 | Pass |
| Dead controls (used every control once) | 0 | 18 of 18 live: 5 filter clicks + keyboard Enter + reduced-motion click pass; 13 links audited, 0 unexpected, 0 placeholders, 0 missing anchors | same markup and audit | Pass |
| Empty state shown | yes or n/a: reason | n/a: every filter matches at least one plate (ST-004) | n/a | Pass |
| Loading state shown | yes or n/a: reason | n/a: filters toggle local DOM synchronously, no request (ST-005) | n/a | Pass |
| Error state shown | yes or n/a: reason | n/a: no form, request or image error state exists locally (ST-005, ST-006, ST-007) | n/a | Pass |
| Disabled state shown | yes or n/a: reason | n/a: no control is ever disabled (ST-005) | n/a | Pass |
| Success state shown | yes or n/a: reason | yes: each filter shows its plate and computed status line (ST-002) | yes | Pass |
| Images / drawn illustrations / product UI on screen | product visible | 4 local previews, first preview top y=947 (within the second viewport, after hero copy and filters); 4 color bars; 1 registration SVG 84×84 | 4 local previews, 1 in first viewport (top y=738); 4 color bars; 1 registration SVG; 5 controls in first viewport | Pass |
| Motion and reduced motion | on, off under reduce | 140ms color/arrow transitions only; 0 keyframes; under reduce 0 moving elements, filter click 0 animations | same; reduced motion 0 elements with motion | Pass |

### App screen checks (app screens only; landing page: "n/a: landing page")

| Check | Target | Measured / evidence | Result |
|-------|--------|---------------------|--------|
| App type and chrome (`S-19`, `S-23`) | chrome fits type; real title bar + window controls + menu bar on desktop; bottom tab bar on mobile; no fake chrome | n/a: landing page. `data-app-type="landing"`, `fakeChrome: []`; no title bar, window controls, browser bar or device status bar; preview mats are plain frames. | n/a |
| Density (`S-23`) | body 13-16px, workspace headings 18-28px, h1 <= 40px, desktop rows 32-48px | n/a: landing page. (For the record: h1 64px at 1440 / 32px at 360; median body 14px.) | n/a |
| First-viewport working control (`S-24`) | before -> after with selector | n/a: landing page. (Working controls exist: five filters at y=554-598 at 1440 and y=592-817 at 360.) | n/a |
| Lists, tables and forms states (`S-22`) | each list/table/form reaches empty, loading, error, disabled, success or n/a: reason | n/a: landing page; no list, table or form; filter states ST-001 to ST-005 documented. | n/a |
| Stat-card rows (`S-20`) | 0 | n/a: landing page; `statCardRows: []`. | n/a |
| Control click-through (`S-21`) | control -> label -> visible result | n/a: landing page. (All 18 controls live: filters pass all five cases + keyboard; links audited.) | n/a |

## 4. Slop list (constitution section 4)

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero | Pass | `gradients: 0` at both widths; flat paper, ink, magenta and swatch fills only; no `background-image` in `styles.css`. |
| S-02 | Three icon cards in a row | Pass | `threeItemRows: 0`; page has one masthead, one hero grid, one filter bar, four plates, one before band and one footer. |
| S-03 | Fake stat cards | Pass | `bigNumbers: 0`, `statCardRows: 0`; the only numbers are small measured check rows and real filters/dimensions. |
| S-04 | Emoji in headings, buttons or titles | Pass | `emojiCount: 0`; arrows in CTAs are `aria-hidden` text glyphs (U+2192), not emoji. |
| S-05 | Everything centered | Pass | `align`: 27 leaf blocks, 0 center, 27 start, 0 other. |
| S-06 | Glass blur panels | Pass | `backdropBlur: 0`; no `backdrop-filter` in `styles.css`. |
| S-07 | Inter as the only font | Pass | Three self-hosted families: Syne, Instrument Sans, Space Mono; `loadedFaces`: Syne 700/800, Instrument Sans 400/500/600, Space Mono 400/700; Inter not loaded. |
| S-08 | Gradient logo wordmark | Pass | Brand is flat ink Syne text plus a 26px line-drawn crosshair SVG; `gradientText: 0`; no `background-clip: text`. |
| S-09 | Filler copy | Pass | `fillerHits: 0`; hero lede, four plate lines, checks and before copy are specific and all true. |
| S-10 | Generic stock hero art | Pass | The four images are real Chromium screenshots of the four examples; the only SVG is the self-made registration mark (circles + crosshair); the brand mark is a 26px square + cross. |
| S-11 | Default Tailwind indigo/violet + slate palette | Pass | `defaultPaletteHits: 0`. |
| S-12 | Pill badge eyebrow above the title | Pass | `pills: 0`, `pillCount: 0`; kicker is plain text with an 8px square; type tags 24px high with square corners; filters square with 2px border. |
| S-13 | Cream + terracotta "warm" palette | Pass | `warmDefault.hit: false`, `creamSurfaces: []`, `rustAccents: []`; paper `#EEF1ED` HSL 105°/12%/94% (not cream 25-70°); magenta `#C2005F` hue 331° (not rust 4-32°). |
| S-14 | Oversized editorial serif hero with no anchor | Pass | `editorialHero.hit: false`: h1 64px in Syne (sans, non-serif); first viewport at 1440 has 1 image and 5 controls. |
| S-15 | Product landing page that never shows the product working | Pass | Four previews of the working examples (`imageAudit` pass); first preview top y=738 at 1440×900; filters change visible plates; demo links open live demos. |
| S-16 | Entire look made of words and rules | Pass | 4 images, 4 color bars with swatch fills, 1 registration SVG, 5 working filter controls; `visualMix.images: 4`. |
| S-17 | Numbered 1-2-3 "how it works" list | Pass | `numberedProof: []`; no ordered list in main sections. |
| S-18 | Two pricing cards side by side | Pass | `twoPriceCards: []`; no prices. |
| S-19 | Fake or decorative chrome | Pass (n/a: landing page) | `fakeChrome: []`; no `[data-titlebar]`, `[data-window-controls]`, `[data-fake-chrome]` or `[data-device-status]`; mats have no browser dots, tabs or address field. |
| S-20 | Rows of big stat cards | Pass (n/a: landing page) | `statCardRows: []`; checks are 14px text rows in a definition list. |
| S-21 | Dead controls | Pass | 18 controls, 0 dead: `placeholderLinks: []`, `missingAnchorTargets: []`; linkAudit pass (13 links, allowed hrefs, 4 demo links exact, 3 before links, 2 repo links, 2 `#examples`, `#main`, `#top`); filters pass 5/5 plus keyboard Enter and reduced-motion click. |
| S-22 | List, table or form without its states | Pass (n/a: landing page) | No list, table or form. Filters cover every button so no empty result exists (ST-004); loading/error/disabled n/a with reasons (ST-005). |
| S-23 | Marketing chrome or density inside an app; chrome that does not fit type | Pass (n/a: landing page) | Landing page surface; no app chrome claimed. |
| S-24 | Static app mock | Pass (n/a: landing page) | Not an app screen; five filter buttons change the visible plates and status line. |

## 5. Constitution check

| Rule | Result | Evidence |
|------|--------|----------|
| C-001 | Pass | Four `article.plate` proof plates, each with preview in a white mat, plate number, type tag, preview size, name, plain line, five-swatch color bar from that example's tokens, three check rows and one demo link (`imageAudit`, `copyStrings`, `linkAudit` pass). |
| C-002 | Pass | No fake browser or window chrome; `fakeChrome: []`; no hero, stat cards or marketing section replaces the plates; page order: masthead, hero+docket, filter bar, four plates, before band, footer. |
| C-003 | Pass | `.plate__no`, `.kicker`, `.verdict__word` and the registration circle use magenta; `.cta` fill is ink; pressed filter fill is ink; only the CTA hover turns magenta. |
| B-001 | Pass | Named idea in `direction.md` section 1, repeated in section 2 above. |
| B-002 | Pass | Product shown doing its job: four Chromium previews of the working examples, filters switching plates, direct demo links; first preview top y=738 at 1440×900; first filter row y=592-817 at 360×800. |
| B-003 | Pass | Both questions answered with selectors, coordinates and measured interactions in section 2. |
| B-004 | Pass | Three named real references with URLs, traits, fit reasons and selectors in section 2 and `direction.md` section 12; each trait visible on screen. |
| B-005 | Pass | Copy pass table above: 0 lorem, 0 placeholders, 0 vague labels, 0 filler; all 12 check numbers re-verified; before numbers from the committed before review. |
| A-001 | Pass | Lowest 5.33:1; 0 failures of 92 (360) and 101 (1440); 0 placeholders. |
| A-002 | Pass | No sideways scroll: scrollWidth 360 = 360; 1440 = 1440. |
| A-003 | Pass | 0 failures of 18 tap targets, smallest 82×44 at both widths. |
| A-004 | Pass | 200% zoom: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen. |
| A-005 | Pass | 3px focus outline with 2px offset: magenta `#C2005F` on paper/white (5.33:1 / 6.07:1), yellow `#F2C300` on ink (11.08:1). |
| A-006 | Pass | One h1; h2 "Examples", four h3, h2 before title; header 1, nav 2, main 1, footer 1; 0 unnamed controls; img alts 140-158 chars. |
| A-007 | Pass | Reduced motion: 0 elements with motion; filter click under reduce shows Wren with 0 running animations and 0 elements with transitions. |
| A-008 | Pass | Filter default/filtered/reset measured (ST-001 to ST-003); empty/loading/error/disabled n/a with reasons (ST-004, ST-005); previews and links documented (ST-006, ST-007). |
| S-01 | Pass | `gradients: 0`. |
| S-02 | Pass | `threeItemRows: 0`. |
| S-03 | Pass | `bigNumbers: 0`, `statCardRows: 0`. |
| S-04 | Pass | `emojiCount: 0`. |
| S-05 | Pass | Alignment 27 start / 0 center / 0 other. |
| S-06 | Pass | `backdropBlur: 0`. |
| S-07 | Pass | Syne + Instrument Sans + Space Mono loaded; Inter not loaded. |
| S-08 | Pass | Flat ink wordmark + line-drawn crosshair mark; `gradientText: 0`. |
| S-09 | Pass | `fillerHits: 0`. |
| S-10 | Pass | Real Chromium previews; self-made registration mark and brand mark. |
| S-11 | Pass | `defaultPaletteHits: 0`. |
| S-12 | Pass | `pills: 0`, `pillCount: 0`; square-cornered tags and filters; plain-text kicker. |
| S-13 | Pass | `warmDefault.hit: false`; paper hue 105°, magenta hue 331°. |
| S-14 | Pass | `editorialHero.hit: false` (non-serif h1 64px; 1 image + 5 controls in first viewport at 1440). |
| S-15 | Pass | Four previews, working filters, demo links; first preview top y=738 at 1440×900. |
| S-16 | Pass | 4 images, 4 color bars, 1 SVG, 5 filter controls. |
| S-17 | Pass | `numberedProof: []`. |
| S-18 | Pass | `twoPriceCards: []`. |
| S-19 | Pass (n/a: landing page) | `fakeChrome: []`; no title bar, window controls, traffic lights, address bar or device status bar. |
| S-20 | Pass (n/a: landing page) | `statCardRows: []`. |
| S-21 | Pass | 18 of 18 controls live; 0 placeholder links; 0 missing anchors; linkAudit pass; filters pass. |
| S-22 | Pass (n/a: landing page) | No list, table or form; filter states covered in ST-001 to ST-005. |
| S-23 | Pass (n/a: landing page) | Landing page surface; no app chrome. |
| S-24 | Pass (n/a: landing page) | Not an app screen; working filters present. |

All 24 slop rules (`S-01` to `S-24`, with `S-19` to `S-24` n/a: landing page), all bar rules (`B-001` to `B-005`), all core principles (`C-001` to `C-003`) and all accessibility floors (`A-001` to `A-008`) are Pass; the matching 40-row gate is in `direction.md` section 13.

## 6. Findings

| ID | Severity | Rule / Requirement | Finding | Where (selector or file) | Fix |
|----|----------|--------------------|---------|--------------------------|-----|
| — | — | — | None. 0 critical, 0 high, 0 medium, 0 low. | — | — |

## 7. What works (keep)

- The proof-sheet idea carries every part of the page: cool paper, black rules, corner crop marks, cyan-magenta-yellow registration mark, process-magenta plate numbers and a white mat around each real preview without fake browser chrome.
- The four previews are the largest objects on the page: 1160×725 at 1440 for the three landscape builds and native 390×844 for Wren in a 414px portrait plate beside its record.
- Every plate prints its evidence: a five-swatch color bar with the example's real token values and three measured check rows that match the examples' Chromium runs.
- Filters are real: five buttons, pressed solid ink, `aria-pressed`, hidden plates removed from layout, computed status line, keyboard Enter works, and a reduced-motion click runs 0 animations.
- Links are exact and plain: four relative demo links one click from each preview, three `../../before/` links, two repo links opening in a new tab with safe `rel`.
- Copy is specific and honest: labels say what happens ("Open Paper Spoon demo", "Show desktop app (1)"), the before verdict carries real numbers from the before review, and 0 controls have vague labels.
- The Wren portrait plate collapses through `@container (max-width: 860px)` so 200% zoom at 1440 passes with 0 clipped, 0 off-screen and no sideways scroll; the docket hides at ≤640px so the phone layout reaches Plate 01 sooner.

## 8. Next action

- The owner checks the page in a browser at `examples/gallery/index.html` (and on the hosted copy once deployed) and confirms the feel before sharing it.
- When hosting, place the gallery folder at `examples/gallery/` beside `potluck/`, `settle/`, `updraft/`, `wren/` and keep `before/` at the site root, so `../potluck/`, `../settle/`, `../updraft/`, `../wren/` and `../../before/` resolve as written. Nothing loads from the network at run time.
- If an example's design or measurements change, re-run `node previews.mjs` and `npm run verify` in `examples/gallery` and update the three check rows for that plate from its new `measurements.json`.
- `gh-pages` was not touched; the owner deploys the hosted copy.
