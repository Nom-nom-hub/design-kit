# Examples Gallery (proof sheet)

The entry page for the four Design Kit examples. It is the fifth example in `examples/`: a landing page built through the same flow, with its own spec, references, tokens, tasks, checklist, analyze report and review.

It replaces the hand-written examples list with a printer's proof sheet: four numbered plates, each with a fresh Chromium preview in a white mat, the example's name and type, one plain line, a five-swatch color bar from that example's `tokens.css`, three measured check rows, and one ink button that opens the live demo. A filter bar shows all four plates or one app type. An ink band at the end links the unchecked before page and prints its FAIL verdict.

**Named idea (`B-001`):** *The gallery that prints the four working examples as numbered proof plates, each opening its live demo in one click.*

![Examples Gallery proof sheet at 1440px](designs/001-examples-gallery/review-1440.png)

360px screenshot: [review-360.png](designs/001-examples-gallery/review-360.png).

## References (`B-004`)

| Reference | Borrowed trait | Where it shows |
|-----------|----------------|----------------|
| Typewolf (https://www.typewolf.com) | White-mat preview plates on a tinted ground with a compact caption directly under the picture. | `.plate__figure` (2px ink frame, 10px white mat), `figcaption`, `h3.plate__name` under the mat. |
| Fonts In Use (https://www.fontsinuse.com) | Work-first catalogue with a ruled header, typed counts beside the filters and dense small metadata rows. | `.plates__bar` (3px rule, counts 4/1/1/1/1, status), `.plate__meta`, `.checks`, `.caption`, `.docket__list`. |
| Godly (https://godly.website) | One row of type filters above the grid, pressed filter solid black, the rest flat and unfilled. | `.filters`, `button.filter[aria-pressed="true"]`, `#filter-status`. |

Rounded pill shapes were dropped from the filter row so the controls stay rectangular tickets and avoid `S-12`.

## What is on the page

- **Masthead:** brand "Design Kit" + crosshair mark + "Proof sheet" tag; links "Examples", "Before the kit" (`../../before/`), "GitHub repo" (external, new tab); skip link first in the tab order.
- **Hero:** kicker, h1 "Four working examples on one proof sheet.", lede, and a docket with an 84px cyan-magenta-yellow registration mark and four sheet facts. The docket hides at 640px and below because its facts repeat in the plate meta, lede and footer.
- **Filter bar:** "Show all (4)", "Show website (1)", "Show web app (1)", "Show desktop app (1)", "Show mobile app (1)" and a polite status line ("Showing 4 of 4 examples." / "Showing 1 of 4 examples: Settle, web app."). Pressed state is solid ink; `aria-pressed` is set on all five.
- **Plate 01 Paper Spoon (Website):** `previews/paper-spoon-1440.png`, 5.71:1, 0 of 73 text nodes fail, 0 of 19 taps fail (smallest 57×44), PASS · 0 slop findings, link `../potluck/`.
- **Plate 02 Settle (Web app):** `previews/settle-1440.png`, 5.11:1, 0 of 69, 0 of 24 (smallest 59×44), PASS · 0 slop findings, link `../settle/`.
- **Plate 03 Updraft (Desktop app):** `previews/updraft-1440.png`, 5.55:1, 0 fail at 360 and 1440, 0 of 29 (smallest 44×44), PASS · 0 slop findings, link `../updraft/`.
- **Plate 04 Wren (Mobile app):** `previews/wren-390.png` at native 390×844 in a 414px portrait plate beside its record, 5.71:1, 0 of 27, 0 of 8 (smallest 111×44), PASS · 0 slop findings, link `../wren/`.
- **Before band:** "The unchecked before page: Paper Spoon's sloppy first draft." with a "FAIL" box: 19 critical · 3 high findings, 12 of 12 S-01–S-12 rules hit, contrast 1:1 with 27 of 63 text nodes failing; button `../../before/`.
- **Footer:** brand, "v0.3.0 · MIT license · Built with the kit's own flow.", three links and a self-contained colophon.

## Preview pictures

Previews are fresh Chromium screenshots of the reviewed builds, taken at a clean viewport in `previews.mjs` (fonts ready, reduced motion on so no entrance animation is in flight, settled 500ms, viewport-only):

| File | Source page | Viewport |
|------|-------------|----------|
| `previews/paper-spoon-1440.png` | `../potluck/after/index.html` | 1440×900 |
| `previews/settle-1440.png` | `../settle/index.html` | 1440×900 |
| `previews/updraft-1440.png` | `../updraft/index.html` | 1440×900 |
| `previews/wren-390.png` | `../wren/index.html` | 390×844 |

The 12 check values printed on the plates were confirmed by re-running the four examples' verifier into temporary outputs in the same Chromium 161.0.8219.4: numbers matched the committed measurements exactly.

## Links contract

All demo links in `index.html` are plain relative links, with no leading slash and no `github.io` URL:

- `../potluck/` (one, on the Paper Spoon CTA)
- `../settle/` (one, on the Settle CTA)
- `../updraft/` (one, on the Updraft CTA)
- `../wren/` (one, on the Wren CTA)
- `../../before/` (three: header nav, before band button, footer nav)
- `https://github.com/Nom-nom-hub/design-kit` (two: header nav and footer nav, new tab, `rel="noopener noreferrer"`)
- In-page anchors `#examples` (two), `#main` (skip link), `#top` (brand)

`interactions.mjs` audits every href against exactly this list, rejects leading slashes, `github.io` URLs, `#`, empty hrefs and missing anchor targets, and checks that all four preview images load at their natural sizes and that all runtime resources are local.

## Measured in real Chromium

Chromium 161.0.8219.4 (Playwright 1.66.1), `designs/001-examples-gallery/measurements.json`:

| Check | 360px | 1440px |
|-------|-------|--------|
| Horizontal overflow | none (360 vs 360) | none (1440 vs 1440) |
| Text contrast, lowest | 5.33:1, 0 of 92 fail | 5.33:1, 0 of 101 fail |
| Tap targets under 44×44 | 0 of 18, smallest 82×44 | 0 of 18, smallest 82×44 |
| 200% zoom at 1440 | n/a | pass: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen |
| Console errors | 0 | 0 |
| Filters | 5 of 5 states pass + keyboard Enter + reduced-motion click (0 animations) | same markup |
| Links | 13 audited: 4 demo links exact, 3 before links, 2 repo links, 2 `#examples`, `#main`, `#top`; 0 dead | same |
| Resources | 7 local refs, 0 external DOM/CSS/resource URLs | same |
| Copy signals | lorem 0, placeholder names 0, vague labels 0, filler 0 | same |
| Slop findings, S-01 to S-24 | 0 (`S-19` to `S-24` n/a: landing page) | 0 |
| Reduced motion | pass, 0 elements with motion | pass |
| Screenshots | 360×5886 | 1440×5952 |

Review: **PASS**, 0 critical / high / medium / low; `B-001` to `B-005` pass; 25 of 25 checklist answers Yes; analyze report 0 findings; 96 tokens, all used, 0 raw colors outside `tokens.css`.

## Full flow files

- Constitution v3.0.0: [`.designkit/memory/constitution.md`](.designkit/memory/constitution.md)
- [design.md](designs/001-examples-gallery/design.md)
- [direction.md](designs/001-examples-gallery/direction.md) + [tokens.css](designs/001-examples-gallery/tokens.css)
- [tasks.md](designs/001-examples-gallery/tasks.md) (20 tasks, 36 requirement IDs covered)
- [checklist.md](designs/001-examples-gallery/checklist.md) (25 of 25 Yes)
- [analyze-report.md](designs/001-examples-gallery/analyze-report.md) (0 findings)
- [review.md](designs/001-examples-gallery/review.md) (PASS, 0 findings)
- [measurements.json](designs/001-examples-gallery/measurements.json)

## Files

```
examples/gallery/
├── index.html
├── styles.css
├── app.js
├── previews.mjs
├── previews/                  # four Chromium previews of the reviewed builds
├── fonts/                     # Syne, Instrument Sans, Space Mono (self-hosted woff2)
├── verify.mjs                 # copy of examples/verify-app.mjs
├── interactions.mjs           # link, image, resource, copy, filter, reduced-motion checks
├── package.json
├── README.md
├── .designkit/memory/constitution.md
└── designs/001-examples-gallery/
    ├── design.md, direction.md, tokens.css
    ├── tasks.md, checklist.md, analyze-report.md, review.md
    ├── measurements.json
    ├── review-360.png, review-1440.png
```

## Reproduce

```sh
cd examples/gallery
npm install --no-audit --no-fund
# copy the seven woff2 files from node_modules/@fontsource into fonts/ (the CI workflow does this)
node previews.mjs     # refresh previews/ from the four examples
npm run verify        # measures the page and runs interactions.mjs
```

The fonts are already committed in `fonts/`; `node_modules/` and `package-lock.json` are not committed. In CI, `.github/workflows/demo-verify.yml` installs gallery dependencies, copies the gallery fonts, captures previews and runs the gallery verify.

## Hosting

The owner's host places the gallery folder one level higher with the other examples beside it:

```
/ (site root)
├── index.html, styles.css, app.js     # Paper Spoon after page
├── before/index.html                  # the unchecked before page
└── examples/
    ├── gallery/                       # this folder
    ├── potluck/
    ├── settle/
    ├── updraft/
    └── wren/
```

From `examples/gallery/index.html`, `../potluck/`, `../settle/`, `../updraft/`, `../wren/` and `../../before/` resolve on that host. In a local `file://` clone those hosted-only targets do not exist, so `interactions.mjs` audits the hrefs instead of clicking them. Nothing loads from the network at run time: fonts, styles, script and previews all live in this folder. `gh-pages` is not touched by this round; the owner deploys the hosted copy.
