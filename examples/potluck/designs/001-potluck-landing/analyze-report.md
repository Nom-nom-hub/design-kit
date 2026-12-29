# Analyze report: Potluck landing page

> Design folder: designs/001-potluck-landing | Date: 2026-12-29 | Round 2 | Command: `npm run verify:after` in `examples/potluck`
> Browser: real Chromium (Playwright). Output files: `after/measurements.json`, `designs/001-potluck-landing/review-360.png`, `review-1440.png`.

## Verdict: PASS

0 slop findings under S-01 to S-18, both bar questions answered, all measurable checks green.

## Measured numbers

| Check | Result |
|-------|--------|
| Overflow 360px | none; scrollWidth 360 equals viewport |
| Overflow 1440px | none; scrollWidth 1440 equals viewport |
| Contrast | min **5.71:1** (`#fix-status` `#C42135` on `#FCFDFF`, 12px 500); 0 failures of 73 text nodes, plus 1 placeholder (7.15:1) |
| Tap targets at 360px | 0 failures of 19; smallest 57×44px |
| 200% zoom at 1440 | pass: layout 720px, scrollWidth 1440, 0 clipped, 0 off-screen |
| Console errors / failed requests | 0 / 0 |
| Fonts loaded | Anton 400 (9 nodes), Space Grotesk 400/600 (38), IBM Plex Mono 500 (17), Caveat 700 (9) |
| States | empty, error (empty + short), success, disabled (3 cards) all reached and readable |
| Product demo: fix chip | yes: `1 tbs` → `1 tbsp`, status `Fixed`, `aria-pressed=true`; undo returns `1 tbs` |
| Product demo: cook mode | yes: 2 taps → `2 of 4 steps done`, bar 50% |
| Reduced motion | pass: 0 elements with motion (0 running animations) under `prefers-reduced-motion: reduce` |
| Slop family 1 (S-01 to S-12) | all 0 |
| Slop family 2 (S-13 to S-18) | creamRustPair false; serifHero false; productNeverShown false; wordsOnly false; numberedProof 0; twoPriceCards 0 |
| Visual mix | images 0, inline SVG/illustration 1 (`role="img"`, 336×224 at 1440, 320×213 at 360), textures 0, keyframes 3, animated elements 3 at 1440 (3 at 360, 2 keyframes) |
| Alignment | 39 text nodes start-aligned, 0 centered |
| Landmarks | header 1, nav 2, main 1, footer 1; one h1 |
| Headings | h1 "Sunday sauce, saved from a smudged index card."; h2s: "Big type for wet hands. One tap to cross a step off.", "Every card goes in the same drawer.", "Free for 25 cards. $4 a month when the whole family joins." |
| Token audit | 75 tokens, 75 used, 0 unused, 0 undefined, 0 raw hex, 0 raw px font sizes |

## Notes

- `productUi.controlsInMain` = 7 (fix chip, 4 cook steps, input, submit); `firstViewportControls` = 1 at 1440 (the fix chip sits in the first viewport).
- The 3-card disabled fill is `rgb(221, 226, 239)` with text `rgb(75, 86, 117)` and `cursor: not-allowed`.
- Screenshots are taken after entrance animations finish with `animations: "disabled"`: `review-360.png` 360×4587, `review-1440.png` 1440×2560.

## Slop findings

None.
