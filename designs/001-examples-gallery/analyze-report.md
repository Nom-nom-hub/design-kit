# Analyze report: Examples Gallery proof sheet

> Design folder: designs/001-examples-gallery | Date: 2026-12-30 | Command: `npm run verify` in `examples/gallery` | Read-only cross-check run after the build
> Browser: Chromium 161.0.8219.4 (Playwright 1.66.1) | Output: `designs/001-examples-gallery/measurements.json`, `review-360.png`, `review-1440.png`
> Files read: `constitution.md` (v3.0.0), `design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md`, `index.html`, `styles.css`, `app.js`, `previews.mjs`, `interactions.mjs`

## Verdict: PASS

`CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0` — ready for implement (and already implemented and reviewed; no file was changed by this analysis).

## Summary

| # | Area | Findings |
|---|------|----------|
| 1 | Coverage | No findings. All 36 requirement IDs (VR-001..009, CP-001..014, IX-001..006, ST-001..007) appear in `direction.md` and in at least one task in `tasks.md`; the coverage table in `tasks.md` has 36 rows. |
| 2 | Drift | No findings. Section order matches (6 sections, P1 first); copy, counts and tokens agree: 96 tokens in `tokens.css`, 96 used in `styles.css`/`index.html`/`app.js`, 0 unused, 0 undefined; 0 raw hex/rgb/hsl values outside `tokens.css`; `direction.md` values match `tokens.css` value for value; `copyStrings` checks the live DOM against the planned h1, labels, names, tags, sizes, 12 check values and before verdict. |
| 3 | Constitution | No findings. The gate in `direction.md` section 13 lists every rule ID: C-001..C-003, B-001..B-005, A-001..A-008, S-01..S-24 = 40 rows, all Pass with evidence; violations "None."; section 1 has the named idea sentence. |
| 4 | References (B-004) | No findings. `design.md` section 4 and `direction.md` section 12 both list three named real references (Typewolf, Fonts In Use, Godly) with URL, borrowed trait (layout / type / interaction), fit reason and where each trait shows; none is generic or unnamed. |
| 5 | Copy pass (B-005) | No findings. 14 CP blocks, no lorem ipsum, filler, "coming soon" or placeholder names; every button and link label names its action (18 labels in `copySignals.controls`); headlines name one thing ("Four working examples on one proof sheet.", "Examples", "Paper Spoon", "The unchecked before page: Paper Spoon's sloppy first draft."); all numbers are measured or taken from committed before-review files and were re-run locally. |
| 6 | App screens (S-19 to S-24) | No findings. Surface is a landing page (`data-app-type="landing"`); no app chrome claimed or drawn, no fake browser or window frame around previews (`fakeChrome: []`), no stat-card rows (`statCardRows: []`), no dead links or missing anchors. Working controls: five filters plus thirteen links, all live; S-19 to S-24 are recorded n/a: landing page. |
| 7 | Vague words | No findings. Scan of `design.md` and `direction.md` for the banned adjective list found no value-bearing use; every choice carries a value, token or measurement. |
| 8 | Missing states and contrast | No findings. Every dynamic part has ST rows: filters (default, filtered, reset measured; empty, loading/error/disabled documented n/a with reasons), previews (loaded; error n/a because files ship locally), links (ST-007). Contrast pairs in section 2 of `direction.md`: lowest 5.33:1 (`#C2005F` on `#EEF1ED`); 92 text nodes at 360 and 101 at 1440 checked in Chromium, 0 failures. |

## Measured numbers (from `measurements.json`)

| Check | Result |
|-------|--------|
| Overflow 360px | none; `scrollWidth` 360 equals viewport 360 |
| Overflow 1440px | none; `scrollWidth` 1440 equals viewport 1440 |
| Contrast | lowest **5.33:1** (`p.kicker`, `#C2005F` on `#EEF1ED`, 11px 700); 0 failures of 92 text nodes at 360 and 101 at 1440; 0 placeholders |
| Tap targets | 0 failures of 18 at both widths; smallest 82×44 |
| 200% zoom at 1440 | pass: layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console errors / page errors / failed requests | 0 / 0 / 0 |
| Fonts | Syne 700/800 (10 nodes), Instrument Sans 400/500/600 (31 at 360, 35 at 1440), Space Mono 400/700 (51 at 360, 56 at 1440); loaded faces 7 |
| Density | h1 32px at 360 / 64px at 1440; median body 14px; body sizes 11, 12, 14, 16, 18px plus 48px plate names and verdict |
| Images | 4 `<img>` previews: 1440×900 ×3 and 390×844 Wren, local `previews/*.png`; alt text 140-158 characters; first preview top y=738 at 1440×900, y=947 at 360×800 |
| Visual mix | 4 images (1 in first viewport at 1440), 4 color bars `[role="img"]`, 1 inline SVG registration mark 84×84 `[role="img"]`, 0 textures, 0 keyframes, 0 animated elements on load |
| Product signals | `appType: "landing"`, `warmDefault.hit: false`, `editorialHero.hit: false` (h1 64px non-serif, first viewport has 1 image and 5 controls), `numberedProof: []`, `twoPriceCards: []` |
| Link audit | 13 links; allowed hrefs only; unexpected 0; leading slash 0; `github.io` hrefs 0; empty/`#` 0; missing anchors 0; demo links exact (`../potluck/`, `../settle/`, `../updraft/`, `../wren/`); before links 3; repo links 2 with `target="_blank"` and `rel="noopener noreferrer"` |
| Resource audit | 7 local refs (`tokens.css`, `styles.css`, 4 previews, `app.js`); 0 external DOM refs; 0 external or `@import` CSS URLs; 0 external resource entries |
| Copy strings | h1, five filter labels, filter pressed states, four plate names, four tags, four viewport labels, 12 check values, four color bar names (no raw hex in markup), before href and verdict all match |
| Filter states | initial All → 4 plates, "Showing 4 of 4 examples."; website → Paper Spoon; web-app → Settle; desktop-app → Updraft; mobile-app → Wren; each hides 3 plates (`display: none`), sets one `aria-pressed="true"`, writes the status line; reset All → 4 plates; keyboard Enter on desktop-app → Updraft; reduced-motion click → Wren with 0 running animations and 0 elements with transitions |
| Copy signals | lorem 0, placeholder names 0, vague labels 0, filler hits 0, emoji 0 |
| Structure | 1 h1, 1 h2 "Examples", 4 h3 plate names, 1 h2 before title; landmarks header 1 / nav 2 / main 1 / footer 1; 0 unnamed controls |
| Slop signals | gradients 0, backdrop blur 0, gradient text 0, pills 0, three-item rows 0, big numbers 0, default palette hits 0; text alignment 27 start / 0 center / 0 other |
| Dead controls | 18 controls: 5 filter buttons (all cases + keyboard + reduced motion) and 13 links (audited hrefs); 0 dead |
| Structure / tokens | 96 tokens defined, 96 used, 0 unused, 0 undefined; 0 raw colors outside `tokens.css` |

## Notes

- `previews.mjs` captures the four previews from `../potluck/after/index.html`, `../settle/index.html`, `../updraft/index.html` and `../wren/index.html` with reduced motion on, fonts ready, 500ms settle, viewport-only screenshots (no full-page), 1440×900 for the three landscape examples and 390×844 for Wren.
- The 12 check values printed on the plates were confirmed by re-running `verify.mjs` on the four examples into temporary output paths in the same Chromium 161.0.8219.4: potluck 5.71:1, 0/73, 0/19 taps min 57×44; settle 5.11:1, 0/69, 0/24 min 59×44; updraft 5.55:1, 0/78 (360) and 0/79 (1440), 0/29 min 44×44; wren 5.71:1, 0/27, 0/8 min 111×44. Numbers matched the committed measurements and the page copy.
- The Wren portrait plate uses `@container (max-width: 860px)` because the verifier's 200% zoom keeps the 1440px media-query viewport; the container query collapses the two-column portrait body at a 720px layout (block width 624px), which removed a 7px horizontal overflow found on the first build.
- The docket is hidden at ≤640px so the phone layout reaches Plate 01 sooner; its four facts repeat in the plate meta (01–04), the hero lede and footer (Chromium checks), and the footer (v0.3.0).
- Hosted-only links (`../potluck/`, `../settle/`, `../updraft/`, `../wren/`, `../../before/`) cannot be clicked through in a local `file://` clone because the owner's host places the gallery folder one level higher; `interactions.mjs` audits their exact href values instead. `gh-pages` was not touched.
- No file in the repository was created, edited or deleted by this analysis.
