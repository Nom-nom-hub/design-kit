# Review: Potluck landing page

> Design folder: designs/001-potluck-landing | Date: 2026-12-29 | Round 2 | Constitution v2.0.0
> Reviewed against: S-01 to S-18, B-001 to B-003, A-001 to A-007, C-001 to C-003, directions in `direction.md`.
> Verdict: **PASS** | Slop findings: **0** | Bar: **PASS**

## The bar to clear (B-001 to B-003)

**B-001: the one named idea, as written in `direction.md` section 1:**

> The page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.

**B-002: What is the one thing you remember?**

The yellow fix chip sitting on the typed white card, overlapping the stained handwritten scan, reading "Tap to fix “1 tbs” → “1 tbsp”". You remember the moment the typed word flips to "1 tbsp" and the status turns from "1 word to check" to "Fixed", while the scan keeps the handwriting as it was written. It is specific to this product and cannot be said of a generic landing page.

Generic answers that would fail: "clean", "warm", "modern", "editorial", "nice colors". None is used.

**B-003: Where does the page show the product doing its job?**

1. Hero, `figure#try` (controls `#fix-chip`, `#typed-card`, `#fix-status`, `#typed-amount`): the scanned card "Grandma Rose · Card 014" sits beside the typed copy; clicking the chip changes `#typed-amount` from "1 tbs" to "1 tbsp", `#fix-status` to "Fixed", `aria-pressed=true`. The scan card is unchanged. Verified in Chromium: fix=yes.
2. Cook band, `section#cook` (controls `.phone`, `.cook-step` ×4, `#cook-progress`, `#cook-bar`): the phone mock runs cook mode; tapping two steps gives "2 of 4 steps done" and bar width 50%. Verified in Chromium: cook=yes.
3. Box band, `section#box` (controls `#recipe-form`, `#recipe-link`, `#recipe-submit`, `#box-empty`, `#box-list`, `#recipe-success`, `#recipe-error`): submitting a link or dish name adds an index card, empty and short entries show errors, the third card disables the button. Verified in Chromium: states yes.
4. Box band, `figure.illustration` (seller → selector: `svg[role="img"]`, title "An open recipe box packed with index cards and a wooden spoon", 336×224 at 1440): self-made drawing of the box that holds the cards, credited in the figcaption and footer.

Not generic: the product UI appears in the first viewport and again in two further sections with working controls.

## Slop findings

| Rule | Finding | Severity |
|------|---------|----------|
| S-01 to S-12 | None. Family 1 counters all 0 in `after/measurements.json`. | — |
| S-13 Cream beige page with rust/terracotta accent | None. Page `#F2F5FC` is hue 222°, 63% saturation, 97% lightness; no cream/beige surface; red `#C42135` is hue 353° (crimson mark), not rust. `creamRustPair` false. | — |
| S-14 Oversized editorial serif hero with no visual anchor | None. H1 and H2s use Anton (display sans); no serif family loaded or measured; hero first viewport holds the card pair and the fix chip. `serifHero` false. | — |
| S-15 Product landing page that never shows the product working | None. Working UI in hero, cook and box bands; product demo checks fix=yes, cook=yes. `productNeverShown` false. | — |
| S-16 Page whose whole look is words and rules | None. 1 self-made SVG illustration, 3 keyframes, 3 animated elements, 2 hard-shadow cards and a phone mock. `wordsOnly` false. | — |
| S-17 Numbered 1-2-3 "how it works" as the main proof | None. `numberedProof` 0; no step section in the main flow. | — |
| S-18 Two pricing cards side by side | None. `twoPriceCards` 0; one ink price band with one sentence and one button. | — |
| B-001 to B-003 | None. Answered above with evidence. | — |

## Measurable checks

| ID | Check | Result | Evidence |
|----|-------|--------|----------|
| A-001 | Contrast ≥ 4.5:1 | Pass | min 5.71:1, 0 failures of 73 (+1 placeholder) |
| A-002 | No sideways scroll at 360 and 1440 | Pass | scrollWidth 360/1440 equals viewport |
| A-003 | Tap targets ≥ 44×44 at 360 | Pass | 0 of 19 fail, smallest 57×44 |
| A-004 | 200% zoom | Pass | layout 720, scrollWidth 1440, clipped 0, off-screen 0 |
| A-005 | Keyboard and visible focus | Pass | native links, buttons, input; 3px focus ring, 3px offset, inverse on dark bands; 7 controls in main |
| A-006 | Console errors / failed requests | Pass | 0 / 0 |
| A-007 | Motion respects reduced motion | Pass | 3 animated elements and 3 keyframes at 1440 normally; 0 with motion under reduce |
| C-001 | One named idea (B-001) | Pass | named idea sentence repeated in hero and section subheads |
| C-002 | Idea not from a template | Pass | index-card workbench, hard offset shadows, rotated cards, fixed-price ink band |
| C-003 | Copy specific to Paper Spoon | Pass | scan card, typed copy, fix chip, cook steps, recipe box |

## States

Empty, error (empty and short), success (1 to 3 cards), disabled (3 cards), fix chip unfixed/fixed, cook steps unchecked/checked: all present and checked in Chromium (`designs/001-potluck-landing/analyze-report.md`). Loading: n/a, no network requests.

## Honest notes

- Price is sample content, marked in the copy; there is one price statement, not a plan table.
- The demo box list, cook progress and fixed word live in memory and reset on reload.
- The v0.1 after page (cream `#F6F0E2` / rust `#B0331A`, Fraunces hero, all text) now fails the expanded gate: its findings are kept in `CHANGELOG.md` under "v0.1 output, now fails under the expanded slop list".

## Verdict

PASS with 0 slop findings. Cleared by review.
