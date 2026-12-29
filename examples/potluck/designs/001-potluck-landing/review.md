# Review: Potluck landing page

> Design folder: designs/001-potluck-landing | Verdict: PASS | Date: 2026-12-29
> Constitution: v1.0.0 | Viewports: 360px, 1440px | Screenshots: review-360.png, review-1440.png
> Rule: FAIL if any CRITICAL or HIGH finding exists. Fix, then re-review until PASS.
> Graded from the running page `after/index.html` in headless Chromium 161.0.8219.4 (Playwright 1.66.1) by `verify.mjs`. Raw numbers: `after/measurements.json`. Nothing here is estimated.

## 1. Verdict

**PASS** — 0 critical, 0 high, 0 medium, 0 low.

- Screenshots: `review-360.png` (360×5672) and `review-1440.png` (1440×3709), full page at device pixel ratio 1.
- Token audit: 58 tokens defined in `tokens.css`, 58 used, 0 raw hex/rgb/hsl values and 0 raw font-size or spacing values in `after/styles.css` and `after/index.html`. The only raw px values are the documented breakpoints (640, 900, 899) and the weight descriptors inside `@font-face`.

## 2. Measured checks

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none | 360 vs 360 | 1440 vs 1440 | Pass |
| Text contrast (lowest ratio) | >= 4.5:1 | 4.81:1 (0 failures of 76 text nodes; 1 placeholder at 7.56:1) | 4.81:1 (0 failures of 76 text nodes; 1 placeholder) | Pass |
| Tap targets under 44x44px | 0 | 0 of 19; smallest 74×44 | 0 of 19; smallest 74×44 | Pass |
| 200% zoom at 1440: sideways scroll / clipped / off-screen text | none | n/a (phone width not in the zoom check) | layout 720; scrollWidth 1440; 0 clipped; 0 off-screen | Pass |
| Console errors, page errors, failed requests | 0 | 0 | 0 | Pass |
| Empty state shown | yes | yes on load: "No cards yet." | yes | Pass |
| Error state shown | yes | yes: empty submit "Nothing to add yet. Paste a recipe link or type a dish name."; short input "That is too short to be a link or a dish name. Check it and try again." | — | Pass |
| Success state shown | yes | yes: card row + "Saved to your box: Sunday sauce, low and slow." (button still active, fill rgb(138, 37, 18) under the pointer) | — | Pass |
| Disabled state shown | yes | yes after 3 cards: submit `disabled`; computed fill rgb(235, 224, 200) = `--color-surface-2`, text rgb(91, 81, 69) = `--color-text-muted`, cursor `not-allowed`; success line adds the 3-card limit | — | Pass |
| Fonts in use | two families | body Public Sans, headings Fraunces; loaded faces Fraunces 700, Public Sans 400, Public Sans 600 | same | Pass |
| Keyboard focus outline (first 4 tab stops) | >= 2px, >= 3:1 | solid 3px rgb(29, 79, 120), offset 3px (7.57:1 on page) | same | Pass |
| Landmarks / unnamed controls | header, main, footer; 0 unnamed | header 1, nav 2, main 1, footer 1; 0 unnamed controls; 0 `img`, 0 `svg` | same | Pass |

State check at 360px (`#recipe-form`):

- Empty on load: `#box-empty` visible ("No cards yet."), list hidden.
- Empty submit: error visible, `aria-invalid="true"`, success hidden, focus back in `#recipe-link`.
- Short input "hi": error visible with the ST-003 copy, `aria-invalid="true"`.
- Add 1 "Sunday sauce, low and slow": 1 row, success visible, error hidden, empty hidden, button active (rgb(138, 37, 18) = `--color-accent-hover` from pointer hover), focus in field.
- Add 2 "https://example.com/pie": 2 rows, title "Link from example.com".
- Add 3 "Grandma's pancakes": 3 rows, submit `disabled`, success line adds "The demo box holds 3 cards, so adding is off until you reload."

## 3. Slop list (constitution section 4)

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero | Pass | 0 elements with a gradient background at either width. Hero sits on solid rgb(246, 240, 226) = `--color-bg` #F6F0E2. |
| S-02 | Three icon cards in a row | Pass | 0 three-item equal rows at either width. How it works is a ruled `<ol>` list; Pricing has 2 plan cards. |
| S-03 | Fake stat cards | Pass | No stat cards. The only large numbers found are step ordinals "1", "2", "3" at 56px and plan prices "$0", "$4" at 44px, the latter marked as sample content. |
| S-04 | Emoji in headings, buttons or titles | Pass | 0 emoji in any text leaf (© in the footer is a legal sign, not emoji). Markers are text "+", "−" and "—". |
| S-05 | Everything centered | Pass | Text alignment: 50 of 50 leaf text blocks left-aligned, 0 centered at both widths. |
| S-06 | Glass blur panels | Pass | 0 elements with `backdrop-filter`. Cards are opaque `--color-surface` #FFFCF4. |
| S-07 | Inter as the only font | Pass | Headings resolve to Fraunces, body to Public Sans; loaded faces Fraunces 700, Public Sans 400, Public Sans 600. Inter is not loaded. |
| S-08 | Gradient logo wordmark | Pass | 0 gradient-clipped text elements. Wordmark is plain text in `--color-text`. |
| S-09 | Filler copy | Pass | 0 hits for the 12 tracked filler terms ("unlock the power", "next level", "revolutionize", "seamlessly", "elevate", "AI-powered", ...). |
| S-10 | Generic stock hero art | Pass | 0 `img`, 0 `svg`. The hero shows a real HTML recipe card with the CP-005 text. |
| S-11 | Default Tailwind indigo/slate palette | Pass | 0 hits for the tracked default hex values (#6366f1, #8b5cf6, #4f46e5, #0f172a, #64748b, #e2e8f0, #94a3b8, #f8fafc, #667eea, #764ba2, #2563eb). |
| S-12 | Pill badge eyebrow above the title | Pass | 0 capsule elements. The kicker is uppercase text with a 3px top rule, no fill and no badge shape. |

## 4. Constitution check

| Rule | Result | Evidence |
|------|--------|----------|
| C-001 | Pass | Hero shows the sample recipe card (`.recipe-card`, `figure` + `article` + `figcaption`); 0 images, 0 svg. |
| C-002 | Pass | Palette tokens only: bg #F6F0E2, surface #FFFCF4, surface-2 #EBE0C8, text #221C16, accent #B0331A; 0 gradients, 0 backdrop blur, 0 default-palette hits. |
| C-003 | Pass | 50/50 text blocks left-aligned; paragraphs capped at `--measure` 36rem. |
| C-004 | Pass | Heading family Fraunces; body family Public Sans; both loaded from `after/fonts/`. |
| A-001 | Pass | Lowest ratio 4.81:1 (accent on surface-2); 0 failures of 76 text nodes + 1 placeholder (7.56:1) at both widths. |
| A-002 | Pass | scrollWidth 360 vs 360 at 360px; 1440 vs 1440 at 1440px. |
| A-003 | Pass | 19 controls, 0 under 44×44 at 360px and 1440px; smallest 74×44. |
| A-004 | Pass | 200% zoom at 1440: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen text. |
| A-005 | Pass | First 4 tab stops: outline solid 3px rgb(29, 79, 120) = `--color-focus`, offset 3px; 7.57:1 on bg, 8.39:1 on surface, 6.56:1 on surface-2. |
| A-006 | Pass | One h1 ("The recipes that raised you, kept in one safe place."), h2 per section, h3 for steps and plans; landmarks header 1, nav 2, main 1, footer 1; 0 unnamed controls. |
| A-007 | Pass | `prefers-reduced-motion: reduce` sets transitions and animations to none and scroll-behavior to auto in `after/styles.css`; no keyframes exist. |
| A-008 | Pass | Empty, two error messages, success, disabled and field states reached in Chromium (section 2); loading n/a: local add, no network. |
| S-01 | Pass | See section 3. |
| S-02 | Pass | See section 3. |
| S-03 | Pass | See section 3. |
| S-04 | Pass | See section 3. |
| S-05 | Pass | See section 3. |
| S-06 | Pass | See section 3. |
| S-07 | Pass | See section 3. |
| S-08 | Pass | See section 3. |
| S-09 | Pass | See section 3. |
| S-10 | Pass | See section 3. |
| S-11 | Pass | See section 3. |
| S-12 | Pass | See section 3. |

## 5. Findings

| ID | Severity | Rule / Requirement | Finding | Where | Fix |
|----|----------|--------------------|---------|-------|-----|
| — | — | — | No findings. | — | — |

Counts: CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0.

## 6. What works (keep)

- The hero shows the product: a real recipe card with ruled ingredient lines, an offset hard shadow and a red rule beside the note.
- The box demo reaches every state in the browser: empty, two errors, success, 3-card disabled; the collapsed sequence is in section 2.
- Palette and typography hold up at both widths: card text, muted text, placeholders, error and success lines all pass 4.5:1; lowest pair is 4.81:1.
- Phone layout at 360px is fluid: no sideways scroll, 44px tap targets, headings and card wrap cleanly.

## 7. Next action

- Ship. No fixes needed.
- After any code change, re-run `npm run verify:after` (or let `.github/workflows/demo-verify.yml` run it) and re-review; never keep a stale PASS.
