# Changelog

All notable changes to Design Kit. Dates are 2026-12-29 unless noted.

## v0.2.0 - Round 2: the "tasteful" slop family, the bar to clear, and a rebuilt demo

### Why

The owner looked at the hosted v0.1 Paper Spoon "after" page and called it "lowkey garbage". The diagnosis: the review gate only carried a negative slop list (`S-01` to `S-12`), so the flow dodged the purple gradient page and landed in the next AI default: cream background, rust accent, giant editorial serif hero, all text, zero product shown, and the safe layout (hero, 1-2-3 steps, two pricing cards, FAQ). It passed review with 0 findings because nothing in the rules forbade taste-free "tasteful" design.

### Kit (PR #4)

- Constitution template: new slop family 2, `S-13` to `S-18`, same format as `S-01` to `S-12`, each with a "What it looks like" line and checkable thresholds:
  - `S-13` cream/beige page with a rust/terracotta accent as the default "warm" palette (computed HSL ranges).
  - `S-14` oversized editorial serif hero over a plain background with no visual anchor.
  - `S-15` product landing page that never shows the product working.
  - `S-16` a page whose whole look is words and rules (no image, illustration, UI, texture or motion).
  - `S-17` numbered 1-2-3 "how it works" list as the main proof.
  - `S-18` two pricing cards side by side as the pricing section.
- Positive gate `B-001` to `B-003` in the constitution template and enforced by `review`:
  - `B-001` one named idea in `direction.md` section 1, written as a sentence a stranger could repeat ("The page that ...").
  - `B-002` the product doing its job on screen, shown with rendered UI, product output or a live demo.
  - `B-003` `review.md` answers "What is the one thing you remember?" and "Where does the page show the product doing its job?" with a selector or measured value; an empty or mood-word answer ("clean", "warm", "modern", "editorial", ...) is a CRITICAL FAIL.
- `review` now runs all 18 S-rules plus the bar questions; `direction` requires the named idea sentence.
- CLI version 0.2.0; 27 unit tests cover both slop families and `B-001` to `B-003` in the templates and commands.

### Demo rework (PR #5)

- `examples/potluck/after/{index.html,styles.css,app.js}` and `examples/potluck/designs/001-potluck-landing/tokens.css` rebuilt around one named idea: *the page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.*
- Hero: cobalt band with the scanned Sunday Sauce card beside the typed copy and a working fix-a-word chip (`1 tbs` to `1 tbsp`, status `Fixed`).
- Cook mode: butter yellow band with a phone mock, four tappable steps and live progress (text and bar).
- The box: self-made recipe-box SVG illustration (credited), working form with empty, error, success and disabled states.
- Price: one ink band with one statement and one button; no plan cards and no 1-2-3 list.
- Type: Anton, Space Grotesk, Caveat (scan card only) and IBM Plex Mono; no Inter and no serif. 75 tokens, all used, 0 raw hex or px font sizes in `after/styles.css`.
- `verify.mjs` extended with family-2 signals, product demo checks and a reduced-motion context; the GitHub Actions workflow regenerated the fonts, `after/measurements.json`, `before/measurements.json` and both review screenshots in real Chromium.
- Flow docs rewritten for round 2: 40 requirement IDs, 18 tasks, 24-check owner checklist, analyze report and a PASS review with S-01 to S-18 evidence.

Measured on the new after page (real Chromium 161.0.8219.4, `examples/potluck/after/measurements.json`):

| Check | Result |
|-------|--------|
| Horizontal overflow at 360 / 1440 | none (`scrollWidth` 360 / 1440) |
| Text contrast | lowest 5.71:1 (`#fix-status` `#C42135` on `#FCFDFF`, 12px 500); 0 failures of 73 text nodes, plus 1 placeholder |
| Tap targets at 360 | 0 failures of 19; smallest 57x44 |
| 200% zoom at 1440 | pass: layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console errors | 0 |
| Fix chip | works: `1 tbs` to `1 tbsp`, status `Fixed`, `aria-pressed=true` |
| Cook mode | works: two taps give `2 of 4 steps done`, bar 50% |
| States | empty, error (empty and short), success, disabled (3 cards) all reached |
| Reduced motion | 0 elements with motion |
| Slop findings, S-01 to S-18 | 0 (`warmDefault` false, `editorialHero` false, `numberedProof` 0, `twoPriceCards` 0, `wordsOnly` false) |
| Product UI | 7 controls in main, 1 in the first viewport at 1440 |
| Visual mix | 1 illustration (336x224 at 1440), 3 keyframes, 3 animated elements |

### v0.1 output, now fails under the expanded slop list

The v0.1 after page (last seen on `main` at commit `131c2e7`, replaced in PR #5) passed the v0.1 gate with 0 findings. Re-graded with the new `verify.mjs` before it was replaced, it fails the expanded gate:

| Rule | v0.1 output | Result under v0.2 |
|------|-------------|--------------------|
| `S-01` to `S-12` | Passed the v0.1 review: no gradients, no icon cards, no fake stats, no emoji, no glass, Fraunces + Public Sans, no pills | Pass (not the problem) |
| `S-13` | Page `#F6F0E2` / surface `#FFFCF4` / `#EBE0C8` with rust accent `#B0331A` | **FAIL**: warm pair detected (cream surface + rust accent) |
| `S-14` | Fraunces 700 h1 at 76px at 1440, 0 images, 0 illustrations and 0 UI controls in the first 800px | **FAIL** at 1440 (hit); the h1 was 44px at 360, so it slipped by on phone width only |
| `S-15` | No product UI anywhere: the recipe box was described in copy only | **FAIL**: no selector where the product does its job |
| `S-16` | 0 images, 0 illustrations, 0 textures, 0 animated elements, 0 rendered product UI | **FAIL**: words and rules only |
| `S-17` | `section#how.how`: "Three steps, no recipe-box guilt." | **FAIL**: numbered 3-step list as the main proof |
| `S-18` | `div.plans`: two price cards, "The Box $0" and "Family Table $4/month" | **FAIL**: two plan cards side by side |
| `B-001` to `B-003` | No named idea sentence; nothing memorable beyond the cream-and-serif mood; no product on screen | **FAIL** |
| Measurable checks | Contrast 4.81:1, 0 of 76 fail; taps 0 of 19 fail, min 74x44; 200% zoom pass; 4 states reached; no overflow | Passed: it was safe, and still failed taste |

The v0.1 page is not kept as a folder in the repo; it remains in git history at `131c2e7`.

### Docs (PR #6)

- Root `README.md`: demo section, measured numbers, v0.1 honesty line and changelog link.
- `examples/potluck/README.md`: new after page, flow files, measured table, product demo checks, fonts and reproduce steps.
- `examples/potluck/FONTS.md`: Anton, Space Grotesk, Caveat and IBM Plex Mono for the after page; Inter for before.
- `examples/potluck/package.json`: removed the unused Fraunces and Public Sans packages.
- `gh-pages` was not touched.

## v0.1.0 - First release

- Nine agent commands (`constitution`, `design`, `clarify`, `direction`, `tasks`, `analyze`, `checklist`, `implement`, `review`) for Claude Code, Cursor and Codex, with templates, a `new_design.py` helper and a starter `tokens.css`.
- Constitution draft with slop rules `S-01` to `S-12` and accessibility floors.
- Paper Spoon before/after demo: a sloppy "before" page and an "after" page built through the flow (the page later re-graded above as "v0.1 output").
