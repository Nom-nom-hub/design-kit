# Review: Potluck landing page

> Design folder: designs/001-potluck-landing | Verdict: **PASS** | Date: 2026-12-30 | Round 4 (v0.3.0 re-review)
> Constitution: v3.0.0 | Surface: landing page
> Viewports: 360px, 1440px | Screenshots: `review-360.png`, `review-1440.png` | Raw data: `after/measurements.json` (Chromium 161.0.8219.4)
> Rule: FAIL if any CRITICAL or HIGH finding exists. Result: 0 critical, 0 high, 0 medium, 0 low, 0 slop findings.

## 1. Verdict

**PASS** — 0 critical, 0 high, 0 medium, 0 low, 0 slop findings. All 18 landing-page slop rules pass (`S-01` to `S-18`); `S-19` to `S-24` are n/a: landing page. `B-001` to `B-005` pass. The page, tokens and styles are unchanged from round 2; this re-review follows the B-004 documentation pass in `design.md` section 4 and `direction.md` section 5. It supersedes the round 2 review under constitution v2.0.0, kept in git history at `b23dae6`.

## 2. The bar to clear (constitution section 5)

Named idea from `direction.md` (B-001):

> The page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.

| Question | Answer (specific, with selector or measured evidence) | Result |
|----------|------------------------------------------------------|--------|
| What is the one thing you remember? | The yellow fix chip `#fix-chip` on the typed white card `.typed-card`, beside the stained handwritten `.scan-card`, reading "Tap to fix “1 tbs” → “1 tbsp”". One click changes `#typed-amount` from "1 tbs" to "1 tbsp", `#fix-status` from "1 word to check" to "Fixed", `aria-pressed` to "true" and the chip to "Fixed to “1 tbsp”. Tap to undo."; the scan card keeps "1 tbsp" as written. Verified in Chromium: `productDemo.fixWord.works` true. | Pass |
| Where does the page show the product doing its job? | 1. Hero `figure#try`: the working scan/typed pair and `#fix-chip` (first-viewport control at 1440, `firstViewportControls` 1). 2. Cook band `section#cook`: `.phone` runs cook mode; two `.cook-step` taps give `#cook-progress` "2 of 4 steps done" and `#cook-bar` 50% (`productDemo.cookMode.works` true). 3. Box band `section#box`: `#recipe-form` reaches empty, empty-error, short-error, success and disabled states; the third card disables `#recipe-submit`. 4. Box band `figure.illustration`: self-made SVG recipe box (336×224 at 1440, 320×213 at 360), credited in the caption and footer. Measured: `controlsInMain` 7. | Pass |

### References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait | Why it fits | Where it shows on screen | Result |
|---|------------------------------------------|----------------|-------------|--------------------------|--------|
| 1 | Papier (https://www.papier.com) | Layout: stationery cards shown as physical paper objects — rounded card edges, ink outline and printed rules. | Paper Spoon sells a box of paper recipe cards, so the cards must read as handled paper on a table, not UI tiles. | `.scan-card` and `.typed-card` (`border: 2px solid var(--color-ink)`, `border-radius: var(--radius-lg)` 16px), `.scan-card__top` 3px crimson printed top rule, `.scan-card::after` blue stain ring; red top rules on the cards in the box SVG. | Pass |
| 2 | Teenage Engineering (https://teenage.engineering) | Layout and type: the product shown large and up front on a flat full-bleed colour field, with small technical labels that name its parts. | A recipe box is a small physical tool; one object per flat band with tab-like labels shows the card pair, phone and box as objects, not a feature list. | Bands `.band--cobalt`, `.band--yellow`, `.band--ink`; `.split__stage` card pair in the hero and `.phone` in the cook band; `.kicker`, `.scan-card__label`, `.typed-card__label`, `.fix-chip__tag`, `.phone__bar`, `.cook-step__num` (`--font-label` IBM Plex Mono 500, 12px, uppercase, `--tracking-wide` 0.08em). | Pass |
| 3 | King Arthur Baking (https://www.kingarthurbaking.com) | Layout and color: recipe page order (title, ingredient list, then notes) with red as a separate accent for labels and rules, never body text. | Cooks already read a recipe as title, ingredients, then note; the product is a recipe card, so the page follows that order and red marks only where the cook must look. | `.scan-card__title`/`.typed-card__title` then `.scan-card__list`/`.typed-card__list` then `.scan-card__note` (`border-left: 3px solid var(--color-red)`); red only on marks: `.scan-card__top` 3px rule, `.scan-card__word` dashed crimson box, `.typed-amount` underline, `#fix-status` text, `.box__item` top rule, form error text (`--color-red`). | Pass |

All three references are named real sites with working URLs, a specific borrowed trait and a fit reason; all three borrowed traits are visible on the running screen and none was dropped.

### Copy pass (B-005)

| Check | Evidence (quote the string and selector) | Result |
|-------|-------------------------------------------|--------|
| No lorem ipsum, filler, "coming soon" or placeholder names | v0.3.0 verifier `copySignals` at 360 and 1440: `loremHits: []`, `placeholderNameHits: []`, `vagueControls: []`; `slopSignals.fillerHits: []`; no "coming soon" string in `after/index.html` or `after/app.js`. All text is Paper Spoon copy, for example "Sunday Sauce", "Grandma Rose · serves 6" and "Don’t rush it. Let it sit until the oil floats." | Pass |
| Every button, tab and menu label names what really happens | Clicked every control in Chromium: header "Start a box", hero "Start a recipe box — free" and price "Start a recipe box" jump to `#box`; "See it work" and "See the fix in action" jump to `#try`; "Cook mode" jumps to `#cook`; "Try the box" jumps to `#box`; footer "Price" jumps to `#price`; `#fix-chip` ("Tap to fix “1 tbs” → “1 tbsp”") changes the typed amount and status and toggles back; each `.cook-step` ("Warm the olive oil in a heavy pot.", "Add onion and garlic. Cook until soft.", "Add tomatoes and a pinch of sugar. Simmer low for 3 hours.", "Taste, add salt, and stir in the basil.") toggles Done and updates progress; "Add to the box" adds the card to `#box-list`. 18 controls, 0 dead; `placeholderLinks: []`, `missingAnchorTargets: []`. | Pass |
| Every headline names one concrete thing | `h1#hero-title` "Sunday sauce, saved from a smudged index card."; `h2#cook-title` "Big type for wet hands. One tap to cross a step off."; `h2#box-title` "Every card goes in the same drawer."; `h2#price-title` "Free for 25 cards. $4 a month when the whole family joins."; card titles "Sunday Sauce"; phone title "Sunday Sauce". | Pass |
| Every number, price, count and claim is true, computed, or marked sample | Counts follow the DOM state: "1 word to check" → "Fixed"; "0 of 4 steps done" → "2 of 4 steps done" and bar 0% → 50%; "The demo box holds 3 cards" matches `MAX_CARDS = 3` in `after/app.js`. "Card 014", "Serves 6 · 3 hours on low", "Serves 6 · 4 steps" and the "$4 a month" / "25 cards" / "5 people" price are sample content and marked: caption "Sample content." under the card pair and "Paper Spoon is a demo product; prices are sample content." in `#price`. No user counts, ratings or uptime claims. | Pass |

No copy finding: no filler, no vague label, no label that promises something else, no invented number. The copy pass stands.

## 3. Measured checks

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none | 360 vs 360 | 1440 vs 1440 | Pass |
| Text contrast (lowest ratio) | >= 4.5:1 | 5.71:1 (`#fix-status`, `#C42135` on `#FCFDFF`, 12px 500), 0 of 73 fail, +1 placeholder passes | 5.71:1, 0 of 73 fail, +1 placeholder passes | Pass |
| Tap targets under 44x44px | 0 | 0 of 19; smallest 57×44 | 0 of 19; smallest 57×44 | Pass |
| 200% zoom: sideways scroll / clipped text | none | n/a | layout 720px, scrollWidth 1440, 0 clipped, 0 off-screen | Pass |
| Console errors / failed requests | 0 | 0 | 0 | Pass |
| Dead controls (used every control once) | 0 | 18 controls, 0 dead | same build | Pass |
| Empty state shown | yes | "The drawer is empty." (load) | same | Pass |
| Loading state shown | n/a: no network | n/a: local in-memory demo, no wait (ST-006) | n/a | Pass |
| Error state shown | yes | empty submit: "Nothing to add yet. Paste a recipe link or type a dish name."; short input: "That is too short to be a link or a dish name. Check it and try again." | same | Pass |
| Disabled state shown | yes | `#recipe-submit` disabled after 3 cards, limit line names the 3-card demo limit | same | Pass |
| Success state shown | yes | "Saved to your box: …" for 3 adds | same | Pass |
| Images / drawn illustrations / product UI on screen | product visible | 0 images, 1 self-made SVG illustration (320×213), 7 controls in main (0 in the first 800px: the card pair follows the copy) | 0 images, 1 illustration (336×224), 7 controls in main, 1 in the first viewport | Pass |
| Motion and reduced motion | on, off under reduce | 3 animated elements, 2 keyframes; reduced motion 0 elements with motion | 3 animated elements, 3 keyframes; reduced motion 0 elements with motion | Pass |

### App screen checks (app screens only; landing page: "n/a: landing page")

| Check | Target | Measured / evidence | Result |
|-------|--------|---------------------|--------|
| App type and chrome (`S-19`, `S-23`) | chrome fits type; real title bar + window controls + menu bar on desktop; bottom tab bar on mobile; no fake chrome | n/a: landing page. Verifier `appType: landing`; no title bar, window controls, menu bar or bottom nav; `fakeChrome: []`. No fake browser bar, address bar or device status bar. `.phone` is an in-page product demo with a "Cook mode" title bar, not app chrome. | n/a |
| Density (`S-23`) | body 13-16px, workspace headings 18-28px, h1 <= 40px, desktop rows 32-48px | n/a: landing page. h1 40px at 360 / 68px at 1440, h2 30px / 48px, body 17px: landing-page scale, not workspace density. | n/a |
| First-viewport working control (`S-24`) | before → after with selector | n/a as an app rule. Landing-page demo control: `#fix-chip` sits in the first viewport at 1440 (`firstViewportControls` 1); before "1 tbs" / "1 word to check" → after "1 tbsp" / "Fixed". | n/a |
| Lists, tables and forms states (`S-22`) | each list/table/form reaches empty, loading, error, disabled, success or n/a: reason | n/a as an app rule. The landing page box form reaches empty, error, success and disabled; loading n/a: no network request. | n/a |
| Stat-card rows (`S-20`) | 0 | n/a: landing page; `statCardRows: []`. | n/a |
| Control click-through (`S-21`) | control → label → visible result | n/a as an app rule. Landing-page controls checked: 18 controls, 0 dead, `placeholderLinks: []`, `missingAnchorTargets: []`. | n/a |

## 4. Slop list (constitution section 4)

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero | Pass | `gradients: []`; every computed `background-image` is `none`; hero is flat `--color-cobalt`. |
| S-02 | Three icon cards in a row | Pass | `threeItemRows: []`. |
| S-03 | Fake stat cards | Pass | `bigNumbers: []`; no stat blocks or counts. |
| S-04 | Emoji in headings, buttons or titles | Pass | `emojiCount: 0`. |
| S-05 | Everything centered | Pass | 39 text nodes, 39 start-aligned, 0 centered (`slopSignals.align`). |
| S-06 | Glass blur panels | Pass | `backdropBlur: []`; panels are solid cards. |
| S-07 | Inter as the only font | Pass | Four families loaded and measured: Anton 400, Space Grotesk 400/600, IBM Plex Mono 500, Caveat 700; no Inter. |
| S-08 | Gradient logo wordmark | Pass | `gradientText: []`; wordmark is solid white text with a yellow spoon mark; SVG gradients 0. |
| S-09 | Filler copy | Pass | `fillerHits: []`; no "unlock", "level up", "seamlessly", "AI-powered". |
| S-10 | Generic stock hero art | Pass | `images: 0`; the only drawn element is the self-made box SVG with `<title>`, `<desc>` and credit. |
| S-11 | Default Tailwind indigo/slate palette | Pass | `defaultPaletteHits: []`. |
| S-12 | Pill badge eyebrow above the title | Pass | `pillCount: 0`; kicker is plain mono text, buttons and chips have 6px radius. |
| S-13 | Cream + terracotta "warm" default palette | Pass | `warmDefault.hit: false`; page `#F2F5FC` is hue 222°, 63% saturation; red `#C42135` is hue 353° (crimson mark), not rust. |
| S-14 | Oversized editorial serif hero with no visual anchor | Pass | h1 is Anton 68px at 1440 (`h1Serif: false`); the first viewport holds the card pair and the fix chip. |
| S-15 | Product landing page that never shows the product working | Pass | Working UI in hero, cook and box bands; `productNeverShown` false; fix=yes, cook=yes, box states reached. |
| S-16 | Entire look made of words and rules | Pass | 1 illustration, 3 keyframes, 3 animated elements, 2 hard-shadow cards, 1 phone mock; `wordsOnly` false. |
| S-17 | Numbered 1-2-3 "how it works" list as main proof | Pass | `numberedProof: []`; the four steps are a working cook-mode UI inside `.phone`. |
| S-18 | Two pricing cards side by side | Pass | `twoPriceCards: []`; one ink price band with one sentence and one button. |
| S-19 | Fake or decorative chrome | n/a: landing page | No app screen; `fakeChrome: []`; no browser bar, title bar, traffic lights or device status bar. `.phone` is the product's cook-mode UI inside the landing-page demo. |
| S-20 | Rows of big stat cards as the dashboard | n/a: landing page | No app screen; `statCardRows: []`; no dashboard. |
| S-21 | Dead controls | n/a: landing page | App-screen rule; page-level check still run: 18 controls, 0 dead, `placeholderLinks: []`, `missingAnchorTargets: []`. |
| S-22 | A list, table or form without its states | n/a: landing page | App-screen rule; the landing-page box form has empty, error, success and disabled states; loading n/a: no network request. |
| S-23 | Marketing chrome or density inside an app screen | n/a: landing page | No app screen; landing hero, bands and page gaps are the landing page itself. |
| S-24 | Static app mock | n/a: landing page | No app screen; the page itself shows the product working (`#fix-chip`, `.cook-step`, `#recipe-form`). |

## 5. Constitution check

| Rule | Result | Evidence |
|------|--------|----------|
| C-001 | Pass | Hero shows the scanned handwritten card beside the typed recipe with the working fix chip; cook-mode phone follows. |
| C-002 | Pass | Cobalt bands, cool paper `#F2F5FC`, butter yellow actions and cook band, ink text, crimson only on marks and errors; no cream+rust, gradients, blur or near-black page background. |
| C-003 | Pass | 39 of 39 text nodes start-aligned; measure capped at 34rem. |
| C-004 | Pass | Anton display (9 nodes), Space Grotesk body (38), Caveat scan only (9), IBM Plex Mono labels (17); no Inter or serif. |
| B-001 | Pass | Named idea quoted in section 2. |
| B-002 | Pass | Working product UI: scan/typed pair + fix chip, cook-mode phone, box form; in the first viewport at 1440 and right after the copy at 360. |
| B-003 | Pass | Both bar questions answered with selectors and measured values. |
| B-004 | Pass | Papier, Teenage Engineering and King Arthur Baking in `design.md` section 4 and `direction.md` section 5, each with borrowed trait, fit reason and where it shows; all three traits visible on the running screen. |
| B-005 | Pass | Copy pass table above; 0 lorem, 0 filler, 0 placeholder names, 0 vague labels, 0 invented numbers; sample content marked. |
| A-001 | Pass | Lowest 5.71:1, 0 failures of 73 text nodes, +1 placeholder passes. |
| A-002 | Pass | No sideways scroll: scrollWidth 360 vs 360 and 1440 vs 1440. |
| A-003 | Pass | 0 of 19 tap targets under 44×44; smallest 57×44. |
| A-004 | Pass | 200% zoom: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen. |
| A-005 | Pass | Native links, buttons and input; 3px focus outline with 3px offset, inverse yellow on dark bands; 18 controls, 0 unnamed. |
| A-006 | Pass | One h1, three h2, landmarks header 1 / nav 2 / main 1 / footer 1; 0 unnamed controls. |
| A-007 | Pass | Reduced motion: 0 elements with motion. |
| A-008 | Pass | Box empty, error, success and disabled; fix chip unfixed/fixed; cook steps unchecked/checked; loading n/a: no network. |
| S-01..S-12 | Pass | All 12 family-1 rules pass; `slopSignals` zero: gradients, blur, gradient text, pills, emoji, three-item rows, big numbers, filler, default palette. |
| S-13..S-18 | Pass | All 6 family-2 rules pass: no cream+rust, Anton h1 not serif, product shown working, illustration + motion + UI, 0 numbered proofs, 0 price cards. |
| S-19..S-24 | n/a: landing page | App-screen family: no app screen in this example. Page-level checks that still apply pass (`fakeChrome` 0, `statCardRows` 0, 18 controls 0 dead, box form states reached). |

All 18 landing-page slop rules (`S-01` to `S-18`) and all bar rules (`B-001` to `B-005`) are Pass; `S-19` to `S-24` are n/a: landing page. The gate in `direction.md` section 7 matches this table.

## 6. Findings

| ID | Severity | Rule / Requirement | Finding | Where (selector or file) | Fix |
|----|----------|--------------------|---------|--------------------------|-----|
| — | — | — | None. 0 critical, 0 high, 0 medium, 0 low. | — | — |

## 7. What works (keep)

- The fix moment: `#fix-chip` on the typed card changes `1 tbs` to `1 tbsp` and the status to "Fixed" while the scan card stays as written; the chip reads "Fixed to “1 tbsp”. Tap to undo."
- Cook mode: the phone mock makes the typed recipe usable with wet hands; two taps move progress to 2 of 4 and the bar to 50%.
- The box form reaches empty, error, success and disabled states with specific copy and a 3-card demo limit that matches the code.
- The three B-004 traits show without a new section: paper cards with rounded edges and printed rules (Papier), product objects on flat colour bands with small tab labels (Teenage Engineering), recipe order with red used only as a mark (King Arthur Baking). The yellow tape strip on `.scan-card__tape` is the page's own physical-card detail, not claimed from a reference.
- The price is one ink band with one sentence and one button, marked as sample content.

## 8. Next action

- None for this round: the page, tokens and styles are unchanged. The owner can view `examples/potluck/after/index.html`.
- When hosting, copy `index.html`, `styles.css`, `app.js`, `fonts/` and `designs/001-potluck-landing/tokens.css` with the same relative paths.
