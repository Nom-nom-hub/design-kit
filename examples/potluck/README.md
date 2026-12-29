# Potluck demo: Paper Spoon

A real before/after run of Design Kit on one small static landing page, with no build step.

**Paper Spoon** is a fictional family recipe box. It is a demo product made for this walkthrough; the prices are sample content.

## What is here

| Path | What it is |
|------|------------|
| `before/` | The sloppy "before" page: generic AI landing page (gradient hero, icon cards, fake stats, emoji headings, Inter only, glass badge, stock rocket art). |
| `after/` | The "after" page, built through the Design Kit flow from the tokens. |
| `.designkit/memory/constitution.md` | The ratified Paper Spoon constitution (v1.0.0) with the slop list `S-01` to `S-12`. |
| `designs/001-potluck-landing/` | The flow files and screenshots for the after build. |
| `verify.mjs` | Headless Chromium measurement script (Playwright 1.66.1). |
| `before/measurements.json`, `after/measurements.json` | Raw measurements written by `verify.mjs`. |
| `FONTS.md` | Font sources and license. |

### Flow files (after build)

1. `designs/001-potluck-landing/design.md` — brief, references, copy, sections P1 to P3, states, requirements, measurable checks, clarifications log.
2. `designs/001-potluck-landing/direction.md` — exact color, type, spacing, motion, layout, components and states, phone behavior, constitution gate, token map.
3. `designs/001-potluck-landing/tokens.css` — the 58 tokens the after page imports.
4. `designs/001-potluck-landing/tasks.md` — 17 tasks in three phases, all ticked, with a coverage table for all 39 requirement IDs.
5. `designs/001-potluck-landing/checklist.md` — 21 owner questions, answered by the owner, cleared for implementation.
6. `designs/001-potluck-landing/analyze-report.md` — read-only cross-check report saved by the owner (0 findings before implement).
7. `designs/001-potluck-landing/review.md` — final review: **PASS**, 0 critical, 0 high, 0 medium, 0 low, with measured values.
8. `before/review.md` — review of the before page against the same constitution: **FAIL**, 19 critical, 3 high.

### Screenshots (real Chromium, full page)

| Page | 360px wide | 1440px wide |
|------|------------|-------------|
| before | `before/screenshots/before-360.png` (360×3709) | `before/screenshots/before-1440.png` (1440×3234) |
| after | `designs/001-potluck-landing/review-360.png` (360×5672) | `designs/001-potluck-landing/review-1440.png` (1440×3709) |

The before 360px screenshot is clipped at 360px, which is what a phone at that width shows; its content is 904px wide (see the overflow measurement below).

## Measured results

Measured in headless Chromium 161.0.8219.4 (Playwright 1.66.1) at 360×800 and 1440×800, device pixel ratio 1. Raw numbers are in the two `measurements.json` files.

| Check | before 360 | before 1440 | after 360 | after 1440 |
|-------|-----------|-------------|-----------|-----------|
| Horizontal overflow (scrollWidth vs viewport) | 904 vs 360 (fail) | 1440 vs 1440 | 360 vs 360 | 1440 vs 1440 |
| Text contrast, lowest ratio | 1:1; 27 of 63 nodes fail | 1:1; 27 of 63 nodes fail | 4.81:1; 0 of 76 fail (+1 placeholder 7.56:1) | 4.81:1; 0 of 76 fail |
| Tap targets under 44×44 | 14 of 15 fail (smallest 58×27.5) | 15 of 15 fail (smallest 46×23.5) | 0 of 19 (smallest 74×44) | 0 of 19 (smallest 74×44) |
| 200% zoom at 1440 | n/a | scrollWidth 1808, 7 text elements off-screen (fail) | n/a | scrollWidth 1440, 0 off-screen, 0 clipped (pass) |
| Console / request errors | 2 events (missing `js/app.js`) | 2 events | 0 | 0 |
| Fonts in use | Inter only | Inter only | Fraunces + Public Sans | Fraunces + Public Sans |
| Slop rules failed (S-01 to S-12) | 12 of 12 | 12 of 12 | 0 | 0 |
| Empty / error / success / disabled states | none exist | none exist | all four reached | — |

After page state check (`#recipe-form`, 360px): empty on load ("No cards yet."); empty submit error "Nothing to add yet. Paste a recipe link or type a dish name."; short input error "That is too short to be a link or a dish name. Check it and try again."; three adds succeed, the third disables the submit button (fill rgb(235, 224, 200), text rgb(91, 81, 69), cursor `not-allowed`) and the success line names the 3-card demo limit.

## Reproduce

From this folder (`examples/potluck`):

```sh
npm install
npx playwright install chromium
npm run verify:before
npm run verify:after
```

`verify:before` and `verify:after` run `verify.mjs`, overwrite the screenshots listed above and write `before/measurements.json` and `after/measurements.json`, printing one summary line per width.

The workflow `.github/workflows/demo-verify.yml` runs the same two commands in GitHub Actions on demo changes outside `main` and on manual dispatch, then commits refreshed screenshots and measurements as Teck. That is how the screenshots and `measurements.json` files in this repository were produced.

## View the pages

Open `before/index.html` or `after/index.html` directly in a browser; both are static and need no server. The after page imports `designs/001-potluck-landing/tokens.css` and its three fonts from `after/fonts/`.

## Honest notes

- Paper Spoon is fictional and the box demo stores nothing: cards live in memory and reset on reload. Loading is n/a (no network), and the success line says so when the 3-card limit is reached.
- `designs/001-potluck-landing/review.md` is the after build's review. `before/review.md` is the before page's review graded against the same constitution, so the fail and the pass can be compared rule by rule.
- The constitution and design files are the ones produced for this demo; the clarify questions and checklist answers were completed by the owner (Teck) as part of the walkthrough.
