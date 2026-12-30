# Potluck demo: Paper Spoon

A real before/after run of Design Kit on one small static landing page, with no build step.

**Paper Spoon** is a fictional family recipe box. It is a demo product made for this walkthrough; the prices are sample content.

## What is here

| Path | What it is |
|------|------------|
| `before/` | The sloppy "before" page: generic AI landing page (gradient hero, icon cards, fake stats, emoji headings, Inter only, glass badge, stock rocket art). |
| `after/` | The "after" page, built through the Design Kit flow from the tokens: the index-card workbench. |
| `.designkit/memory/constitution.md` | The ratified Paper Spoon constitution (v3.0.0) with slop families `S-01` to `S-24` (`S-19` to `S-24` n/a: landing page), the bar `B-001` to `B-005` and the accessibility floors. |
| `designs/001-potluck-landing/` | The flow files and screenshots for the after build. |
| `verify.mjs` | Headless Chromium measurement script (Playwright 1.66.1). |
| `before/measurements.json`, `after/measurements.json` | Raw measurements written by `verify.mjs`. |
| `FONTS.md` | Font sources and license. |

### Flow files (after build, round 2; references, gate and review updated in round 4)

1. `designs/001-potluck-landing/design.md` — brief, named idea (`B-001`), references (`B-004`, with borrowed trait and fit reason), copy, sections, 9 states, 11 interactions, 40 requirements, measurable checks, clarifications log.
2. `designs/001-potluck-landing/direction.md` — the named idea sentence, palette with measured ratios, four type roles, layout and motion, B-004 reference table with the where-it-shows column, token map and the 41-rule gate table (`S-01` to `S-24`, `B-001` to `B-005`; `S-19` to `S-24` n/a: landing page).
3. `designs/001-potluck-landing/tokens.css` — the 75 tokens the after page imports (all used, 0 raw hex or px font sizes in `after/styles.css`).
4. `designs/001-potluck-landing/tasks.md` — round 2 tasks: 18 tasks in three phases, all ticked, with a coverage table for all 40 requirement IDs.
5. `designs/001-potluck-landing/checklist.md` — round 2 checklist: 24 owner questions, answered by the owner, cleared for implementation.
6. `designs/001-potluck-landing/analyze-report.md` — round 2 read-only cross-check report saved by the owner, with the measured numbers and 0 slop findings under `S-01` to `S-18`.
7. `designs/001-potluck-landing/review.md` — round 4 review under constitution v3.0.0: **PASS**, 0 critical, 0 high, 0 medium, 0 low, 0 slop findings; B-004 reference table (Papier, Teenage Engineering, King Arthur Baking), B-005 copy pass, both bar questions answered with selectors and measured values, `S-19` to `S-24` n/a: landing page.
8. `before/review.md` — review of the before page against the same constitution: **FAIL**, 19 critical, 3 high.

### The after page

**One named idea:** the page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.

- Hero: cobalt band, scanned "Sunday Sauce" card (tape strip, Caveat handwriting, dashed crimson box on `1 tbsp`, blue stain ring) beside the white typed copy with a hard yellow shadow. The yellow fix chip `#fix-chip` says "Tap to fix “1 tbs” → “1 tbsp”"; tapping it changes the typed amount, the status ("1 word to check" to "Fixed") and the chip, while the scan card stays as written.
- Cook mode: butter yellow band with a phone mock; four `.cook-step` buttons toggle done, and `#cook-progress` plus `#cook-bar` follow ("0 of 4 steps done" to "4 of 4 steps done").
- The box: self-made recipe-box SVG illustration (credited in the caption and footer) next to a working form with empty, error (empty and short), success and disabled (3 cards) states.
- Price: one ink band with one sentence and one button. No plan cards, no 1-2-3 list.

### Screenshots (real Chromium, full page)

| Page | 360px wide | 1440px wide |
|------|------------|-------------|
| before | `before/screenshots/before-360.png` (360×3709) | `before/screenshots/before-1440.png` (1440×3234) |
| after (round 2) | `designs/001-potluck-landing/review-360.png` (360×4587) | `designs/001-potluck-landing/review-1440.png` (1440×2560) |

The before 360px screenshot is clipped at 360px, which is what a phone at that width shows; its content is 904px wide (see the overflow measurement below).

## Measured results

Measured in headless Chromium 161.0.8219.4 (Playwright 1.66.1) at 360×800 and 1440×800, device pixel ratio 1. Raw numbers are in the two `measurements.json` files.

| Check | before 360 | before 1440 | after 360 | after 1440 |
|-------|-----------|-------------|-----------|-----------|
| Horizontal overflow (scrollWidth vs viewport) | 904 vs 360 (fail) | 1440 vs 1440 | 360 vs 360 | 1440 vs 1440 |
| Text contrast, lowest ratio | 1:1; 27 of 63 nodes fail | 1:1; 27 of 63 nodes fail | 5.71:1; 0 of 73 fail (+1 placeholder 7.15:1) | 5.71:1; 0 of 73 fail |
| Tap targets under 44×44 | 14 of 15 fail (smallest 58×27.5) | 15 of 15 fail (smallest 46×23.5) | 0 of 19 (smallest 57×44) | 0 of 19 (smallest 57×44) |
| 200% zoom at 1440 | n/a | scrollWidth 1440, 7 text elements off-screen (fail) | n/a | layout 720, scrollWidth 1440, 0 off-screen, 0 clipped (pass) |
| Console / request errors | 2 events (missing `js/app.js`) | 2 events | 0 | 0 |
| Fonts in use | Inter only | Inter only | Anton + Space Grotesk + Caveat + IBM Plex Mono | Anton + Space Grotesk + Caveat + IBM Plex Mono |
| Slop rules failed (S-01 to S-12) | 12 of 12 | 12 of 12 | 0 | 0 |
| Slop rules failed (S-13 to S-18) | 0 (not applicable to the sloppy page) | 0 | 0 | 0 |
| Reduced motion (0 elements with motion) | n/a | n/a | pass | n/a |

After page product checks (`productDemo` in `after/measurements.json`):

- Fix chip: before `1 tbs` / "1 word to check" / `aria-pressed=false`; after one click `1 tbsp` / "Fixed" / `aria-pressed=true` / chip "Fixed to “1 tbsp”. Tap to undo."; the scan card text is unchanged.
- Cook mode: before "0 of 4 steps done" / bar 0%; after two taps "2 of 4 steps done" / bar 50%.
- States (`#recipe-form`, 360px): empty on load ("The drawer is empty."); empty submit error "Nothing to add yet. Paste a recipe link or type a dish name."; short input error "That is too short to be a link or a dish name. Check it and try again."; three adds succeed, the third disables the submit button (fill rgb(221, 226, 239), text rgb(75, 86, 117), cursor `not-allowed`) and the success line names the 3-card demo limit.

Taste signals on the after page: `warmDefault` false (page `#F2F5FC` is hue 222°, 63% saturation), `editorialHero` false (Anton h1, 68px at 1440, no serif), `numberedProof` 0, `twoPriceCards` 0, `productUi` 7 controls in main (1 in the first viewport at 1440), visual mix: 1 illustration (336×224 at 1440, 320×213 at 360), 3 keyframes and 3 animated elements at 1440, 0 elements with motion under `prefers-reduced-motion: reduce`.

## Reproduce

From this folder (`examples/potluck`):

```sh
npm install
npx playwright install chromium
npm run verify:before
npm run verify:after
```

`verify:before` and `verify:after` run `verify.mjs`, overwrite the screenshots listed above and write `before/measurements.json` and `after/measurements.json`, printing one summary line per width. `verify:after` also clicks the fix chip, taps two cook steps, walks the box states and loads the page once with reduced motion.

The workflow `.github/workflows/demo-verify.yml` runs the same two commands in GitHub Actions on demo changes outside `main` and on manual dispatch, then commits refreshed fonts, screenshots and measurements as Teck. That is how the fonts, screenshots and `measurements.json` files in this repository were produced.

## View the pages

Open `before/index.html` or `after/index.html` directly in a browser; both are static and need no server. The after page imports `designs/001-potluck-landing/tokens.css` and its five font files from `after/fonts/`.

## Round 4 regrade (Design Kit v0.3.0)

The Paper Spoon after page stays unchanged as the **website / landing page** example. The round 3 regrade failed `B-004` because `design.md` and `direction.md` gave no borrowed-trait label, no fit reason and no "where it shows" column. Round 4 does a real B-004 pass on the page as built, in the v0.3.0 table format:

| # | Reference | Borrowed trait | Where it shows |
|---|-----------|----------------|----------------|
| 1 | Papier (https://www.papier.com) | Layout: stationery cards shown as physical paper objects — rounded card edges, ink outline and printed rules. | `.scan-card`, `.typed-card`, `.scan-card__top`, `.scan-card::after` |
| 2 | Teenage Engineering (https://teenage.engineering) | Layout and type: the product shown large and up front on a flat full-bleed colour field, with small technical labels that name its parts. | `.band--cobalt` / `.band--yellow` / `.band--ink`, `.split__stage`, `.phone`, `.kicker`, `.scan-card__label`, `.typed-card__label`, `.phone__bar`, `.cook-step__num` |
| 3 | King Arthur Baking (https://www.kingarthurbaking.com) | Layout and color: recipe page order (title, ingredient list, then notes), with red as a separate accent for labels and rules only. | `.scan-card__title`, `.typed-card__list`, `.scan-card__note`, `.scan-card__word`, `.typed-amount`, `--color-red` marks |

All three traits were already on the page; none is claimed without a selector or token. No page file, token or style changed. The B-004 gap was documentation only, so the fix is in `design.md` section 4, `direction.md` section 5 and the gate table, the constitution (v2.0.0 to v3.0.0, adding `S-19` to `S-24`, `B-004` and `B-005`), and a fresh review under v0.3.0:

| Rule | Result | Evidence |
|------|--------|----------|
| `B-004` named real references | **Pass** | `design.md` section 4 and `direction.md` section 5 give three named real sites with URL, borrowed trait, fit reason and where it shows; `review.md` checks each trait on the running page. |
| `B-005` copy pass | Pass | v0.3.0 verifier `copySignals` at 360 and 1440: lorem 0, placeholder names 0, vague labels 0, filler 0. Labels match actions: "Start a box" / "Start a recipe box" jump to the box form, "Add to the box" adds a card, the fix chip names its change, cook steps toggle. Headlines name concrete things, and the price note says prices are sample content. |
| `S-19` to `S-24` | n/a: landing page | No app screen in this example. |
| `S-01` to `S-18`, `B-001` to `B-003`, measurable checks | Pass | Re-run with the v0.3.0 verifier in Chromium 161.0.8219.4: overflow none at 360 and 1440, lowest contrast 5.71:1 (0 of 73 fail, +1 placeholder passes), taps 0 of 19 (smallest 57x44), 200% zoom pass (layout 720, 0 clipped, 0 off-screen), console 0, reduced motion 0 elements with motion, fix chip `1 tbs` to `1 tbsp`, cook 2 taps to 50%, all box states reached, 0 slop findings. |

The round 4 review is in `designs/001-potluck-landing/review.md`; the round 2 review it replaces is in git history at `b23dae6`. The round 3 regrade and the round 4 change are recorded in the root [CHANGELOG.md](../../CHANGELOG.md#round-4-paper-spoon-passes-b-004).

## Honest notes

- Paper Spoon is fictional and the box demo stores nothing: cards live in memory and reset on reload. Loading is n/a (no network), and the success line says so when the 3-card limit is reached.
- The before page fails the v0.2 gate hard (19 critical, 3 high). The v0.1 after page passed the old gate (S-01 to S-12 only) and now fails `S-13` to `S-18` and `B-001` to `B-003`; the regrade table is in the root [CHANGELOG.md](../../CHANGELOG.md#v01-output-now-fails-under-the-expanded-slop-list). The v0.1 page stays in git history at `131c2e7`.
- `designs/001-potluck-landing/review.md` is the after build's round 4 review under constitution v3.0.0 (the round 2 review is in git history at `b23dae6`). `before/review.md` is the before page's review graded against the same constitution, so the fail and the pass can be compared rule by rule.
- The constitution and design files are the ones produced for this demo; the clarify questions and checklist answers were completed by the owner (Teck) as part of the walkthrough.
