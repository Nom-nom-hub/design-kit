# /designkit.review

Open the running page in a real browser, screenshot it at 360px and 1440px, grade it against the constitution, the slop list and the measurable checks, and save `review.md`. FAIL means fix and re-review until PASS.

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
- Slop scan: check EVERY rule `S-01` to `S-12` from the constitution and cite the rule number in the report. Use the screenshots plus computed styles: gradient backgrounds (`background-image` on the hero), 3-card rows, stat-number rows, emoji in headings and controls (Unicode emoji ranges), `text-align: center` share, `backdrop-filter`, resolved font families on headings vs body, `background-clip: text` wordmarks, filler phrases from `S-09`, stock-style art (`S-10`), Tailwind default palette hex values (`S-11`), pill eyebrow badges (`S-12`). A slop rule that is present is a CRITICAL finding, even if it looks fine.
- Constitution check: every rule ID in the constitution gets Pass or Fail with evidence (measured value, selector or screenshot observation).
- Severity:
  - CRITICAL: a slop rule hit (`S-###`), a constitution MUST or MUST NOT violation, body text contrast below 4.5:1, sideways scroll at 360, missing main action, console error, broken or missing required state.
  - HIGH: tap target below 44px, 200% zoom clipping or sideways scroll, missing hover/focus/disabled state, large-text contrast below 3:1, layout break at 360 or 1440.
  - MEDIUM: inconsistency with `direction.md`, weak copy, minor crowding, missing evidence.
  - LOW: nit or typo.
- Verdict: PASS only when there are zero CRITICAL and zero HIGH findings. Any CRITICAL or HIGH means FAIL.
- Fix and re-review loop: if FAIL, apply the fixes (tokens only, no new ad-hoc values), tick the affected tasks in `tasks.md`, then run the whole review again from a fresh browser load. Repeat until PASS. If a fix needs a new token, add it to `direction.md` and `tokens.css` first.
- Do not soften a FAIL because the rest looks good, and do not write PASS with an open CRITICAL or HIGH.
- Keep the report tight: tables, measured numbers, evidence. No praise padding.

## Steps

1. Read the constitution, design and direction. Note the constitution version and its slop rules.
2. Start or find the running page. In a real browser at 360 and 1440: load, wait, screenshot, measure overflow, tap targets, contrast, 200% zoom, console errors, state visibility and the slop signals.
3. Fill the slop table: `S-01` to `S-12`, each Pass or Fail with evidence. Fill the constitution table: every rule ID.
4. Write findings by severity with evidence and fixes. Set PASS or FAIL using the rule above.
5. If FAIL: fix the findings under `implement`'s rules, then repeat steps 2 to 4. New screenshots overwrite the old ones and `review.md` describes the final build.
6. If PASS: finish and report the verdict, the lowest contrast ratio, any remaining MEDIUM or LOW findings, and the screenshot paths.

## Done When

- `review-360.png` and `review-1440.png` exist in the design folder and come from the final build (newer than the last code change).
- `review.md` has a verdict, the measured checks table with real numbers at both widths, the slop table citing every rule `S-01` to `S-12`, the constitution table with every rule ID, and findings by severity with evidence and fixes.
- The verdict follows the rule: FAIL if any CRITICAL or HIGH, PASS only when both are zero.
- If the first pass failed, fixes were applied and the review was rerun to a final verdict.
- No raw values were added outside `tokens.css`.
