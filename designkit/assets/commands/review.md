# /designkit.review

Open the running page in a real browser, screenshot it at 360px and 1440px, grade it against the constitution (the bar to clear, the slop list and the measurable checks), and save `review.md`. FAIL means fix and re-review until PASS.

## What it reads

- `.designkit/memory/constitution.md` (the version being graded)
- `designs/NNN-slug/design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md`
- `.designkit/templates/review-template.md`
- The running page (local dev server or file URL).

## What it writes

- `designs/NNN-slug/review.md`
- `designs/NNN-slug/review-360.png` and `designs/NNN-slug/review-1440.png`: full-page screenshots of the current build, 360 and 1440 CSS px wide at device pixel ratio 1.
- If the verdict is FAIL: fixes in the app files under `implement`'s token rules, a ticked `tasks.md`, then a full re-review that overwrites the screenshots and `review.md`. Never keep a stale PASS.

## Hard rules

- Grade the running page, not the source. Open it in a real browser (headless Chromium is fine). Wait for fonts and network idle before measuring or screenshotting. If it does not run, say why and stop; do not guess.
- Take fresh screenshots after every code change and save them in the design folder with the exact names above. Never reuse an old screenshot.
- Measure, do not estimate:
  - Horizontal overflow at 360 and 1440: `document.documentElement.scrollWidth` against the viewport width.
  - Tap targets at 360: every visible `a[href]`, `button`, `input`, `select`, `textarea`, `summary` and `[role=button]` is at least 44x44 CSS px. List each failure with its measured size.
  - Text contrast for every visible text node against its real background (worst color if the background is a gradient): body text at least 4.5:1; text at 24px+, or 19px+ bold, at least 3:1. Report the lowest ratio and every failure.
  - 200% zoom: zoom the page to 200% (CSS zoom 200% on the root at 1440px wide, or an equivalent real zoom) and check for sideways scroll and clipped text.
  - Console errors and page errors at both widths: must be 0. Record any that happen.
  - States: empty and error states are visibly shown and reachable (interact with the control if needed).
- Bar to clear (constitution section 5): answer BOTH questions in `review.md` section 2, in plain sentences a stranger can check:
  - "What is the one thing you remember?"
  - "Where does the page show the product doing its job?"
  Each answer MUST name a concrete element, state, selector or measured value on the running page, and the second answer MUST point at a rendered UI, product output or live demo that does the product's main job. Also quote the `Named idea (B-001)` sentence from `direction.md` and check that the page actually delivers it. An empty answer, a missing named idea, a restatement of the brief, or a mood word alone ("clean", "warm", "modern", "editorial", "minimal", "bold", "beautiful", "sleek", "polished", "elegant", "tasteful", "premium", "cozy", "refined", "calm") is a CRITICAL finding (`B-003`, or `B-001` when the named idea is missing) and the verdict is FAIL. If the review cannot point at a selector where the product does its job, that is `B-002` and `S-15`, CRITICAL.
- Slop scan: check EVERY rule `S-01` to `S-18` (both baseline families) plus any extra `S-19`+ in the constitution and cite the rule number in the report. Use the screenshots plus computed styles:
  - First family (`S-01` to `S-12`): gradient backgrounds (`background-image` on the hero), 3-card rows, stat-number rows, emoji in headings and controls (Unicode emoji ranges), `text-align: center` share, `backdrop-filter`, resolved font families on headings vs body, `background-clip: text` wordmarks, filler phrases from `S-09`, stock-style art (`S-10`), Tailwind default palette hex values (`S-11`), pill eyebrow badges (`S-12`).
  - Second family (`S-13` to `S-18`): computed background and accent colors for the cream/off-white/beige + rust/terracotta/burnt-orange pair (`S-13`); h1 font size and family (serif or not) and whether the first 800px has a visual anchor: image, drawn illustration or product UI control (`S-14`); rendered product UI on the page doing the product's main job with real content and a visible control or state (`S-15`); counts of images, drawn illustrations (SVG with role `img` or 96px+), rendered product UI, texture layers and keyframe animations (`S-16`); a "How it works" or "Three steps" numbered list of exactly 3 plain items with no product UI inside (`S-17`); two price cards side by side, each with a price, a short list and its own button (`S-18`).
  A slop rule that is present is a CRITICAL finding, even if it looks fine.
- Constitution check: every rule ID in the constitution (`C-###`, `B-###`, `A-###`, `S-###`) gets Pass or Fail with evidence (measured value, selector or screenshot observation).
- Severity:
  - CRITICAL: a slop rule hit (`S-###`), a bar rule hit (`B-###`, including an empty or generic bar answer), a constitution MUST or MUST NOT violation, body text contrast below 4.5:1, sideways scroll at 360, missing main action, console error, broken or missing required state.
  - HIGH: tap target below 44px, 200% zoom clipping or sideways scroll, missing hover/focus/disabled state, large-text contrast below 3:1, layout break at 360 or 1440.
  - MEDIUM: inconsistency with `direction.md`, weak copy, minor crowding, missing evidence.
  - LOW: nit or typo.
- Verdict: PASS only when there are zero CRITICAL and zero HIGH findings. Any CRITICAL or HIGH means FAIL.
- Fix and re-review loop: if FAIL, apply the fixes (tokens only, no new ad-hoc values), tick the affected tasks in `tasks.md`, then run the whole review again from a fresh browser load. Repeat until PASS. If a fix needs a new token, add it to `direction.md` and `tokens.css` first. If the page fails the bar to clear because the whole direction is a safe, product-free template, do not polish it: the fix is to return to `direction` and build around the named idea and a visible product UI.
- Do not soften a FAIL because the rest looks good, and do not write PASS with an open CRITICAL or HIGH.
- Keep the report tight: tables, measured numbers, evidence. No praise padding.

## Steps

1. Read the constitution, design and direction. Note the constitution version, its bar rules and its slop rules. Copy the `Named idea (B-001)` sentence.
2. Start or find the running page. In a real browser at 360 and 1440: load, wait, screenshot, measure overflow, tap targets, contrast, 200% zoom, console errors, state visibility, motion and the slop signals.
3. Answer the bar-to-clear questions from what the running page shows, naming selectors and states. Fill the bar table.
4. Fill the slop table: every rule `S-01` to `S-18` (plus any `S-19`+), each Pass or Fail with evidence. Fill the constitution table: every rule ID.
5. Write findings by severity with evidence and fixes. Set PASS or FAIL using the rule above.
6. If FAIL: fix the findings under `implement`'s rules, then repeat steps 2 to 5. New screenshots overwrite the old ones and `review.md` describes the final build.
7. If PASS: finish and report the verdict, the two bar answers, the lowest contrast ratio, any remaining MEDIUM or LOW findings, and the screenshot paths.

## Done When

- `review-360.png` and `review-1440.png` exist in the design folder and come from the final build (newer than the last code change).
- `review.md` has a verdict; section 2 quotes the named idea from `direction.md` and answers both bar-to-clear questions with concrete evidence; the measured checks table has real numbers at both widths; the slop table cites every rule `S-01` to `S-18` (plus any `S-19`+); the constitution table lists every rule ID; and findings are listed by severity with evidence and fixes.
- The verdict follows the rule: FAIL if any CRITICAL or HIGH, PASS only when both are zero. A generic or empty bar answer is never a PASS.
- If the first pass failed, fixes were applied and the review was rerun to a final verdict.
- No raw values were added outside `tokens.css`.
