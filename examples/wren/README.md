# Wren — phone bird log (mobile app example)

A working mobile app screen built through the Design Kit v0.3.0 flow, with no build step and no runtime network. **Wren** is a fictional phone bird log for a Saturday morning walk: log a sighting in three taps and stamp each species onto a hand-drawn life list.

**Hosted page path:** `examples/wren/index.html` (imports `styles.css`, `app.js`, `fonts/*.woff2` and `designs/001-bird-log/tokens.css` with relative paths).

**Named idea (B-001):** _The phone bird log that turns a sighting into three taps and stamps each species onto a hand-drawn life list._

## What is here

| Path | What it is |
|------|------------|
| `index.html` | The mobile app screen: header, Today panel with memo and field cards, log form, Life list panel, Places panel, footer and bottom tab bar. `<body data-app-type="mobile-app">`. |
| `styles.css` | Layout, components and motion. Uses `var(--token)` for every value; the only raw px is the 640px media query. |
| `app.js` | Vanilla JS: sample data in memory, all controls, the 650ms Life list opening wait and the 500ms saving wait. |
| `fonts/` | Self-hosted woff2: Gabarito 600/700, Atkinson Hyperlegible 400/700, Spline Sans Mono 500 (SIL OFL 1.1 via Fontsource). |
| `verify.mjs` | Headless Chromium measurement script (Playwright 1.66.1), shared copy of `examples/verify-app.mjs`. |
| `interactions.mjs` | Page-specific checks: first-viewport control, tabs, Life list loading/filters/empty, log form and merge, Places, contrast per tab, 21-control dead-control sweep, copy pass, state summary. Also writes the 360px state screenshots. |
| `package.json` | `npm run verify` script and devDependencies (Playwright + three Fontsource packages). |
| `.designkit/memory/constitution.md` | Wren's ratified constitution (v3.0.0) on the v0.3.0 baseline: `C-001..C-003`, `A-001..A-008`, `B-001..B-005`, `S-01..S-24`. |
| `designs/001-bird-log/` | Flow docs, tokens, measurements, review screenshots and state screenshots. |

### Flow files (`designs/001-bird-log/`)

1. `design.md` — surface, audience, feeling, three named references with borrowed traits and fit reasons, copy table `CP-001..CP-015`, sections, states `ST-001..ST-014`, interactions `IX-001..IX-012`, 53 requirements `VR/CP/IX/ST`, measurable checks.
2. `direction.md` — named idea, palette with computed contrast ratios, type, spacing, motion, grid, app chrome and 21 working controls, layout, component states, 360px behavior, the `B-004` reference table, the 40-rule constitution gate (all Pass), Violations None, token map of all 104 tokens.
3. `tokens.css` — 104 tokens; every one used, none undefined. Raw hex lives only here (plus the URL-encoded stage pattern in `styles.css`).
4. `tasks.md` — 12 tasks in three phases, all ticked, coverage table for all 53 requirement IDs.
5. `checklist.md` — 25 owner questions (CL-01..CL-25), answered Yes, traced to real IDs; owner verdict Teck / 2026-12-29.
6. `analyze-report.md` — read-only cross-check, eight areas "No findings", `CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0`, ready for implement.
7. `review.md` — final review: **PASS**, 0 critical, 0 high, 0 medium, 0 low, 0 slop findings, both bar questions answered with selectors and measured values.
8. `measurements.json` — raw Chromium numbers from `npm run verify`.
9. Screenshots: `review-360.png` (360×800), `review-1440.png` (1440×800) and state shots at 360px: `state-loading-360.png`, `state-life-list-360.png`, `state-life-empty-360.png`, `state-places-360.png`, `state-log-form-360.png`.

## What the app does

The phone shows a 390px app column on a mist stage above 640px; at 360px it is full-bleed. The header holds the wren mark, "Wren", "Saturday 29 December" and a "Sample field notes" tag. The main area scrolls inside the app frame and the 3-tab bottom bar stays at the bottom.

- **Today** — "Today's sightings" with a computed count line ("3 sightings · 6 birds logged today"), a field memo with a self-made wren drawing and one field note, a marigold **Log a sighting** button, and three field cards (Wren ×2 at Garden feeders 09:42, Robin ×1 at Mill pond 08:55, Blue tit ×3 at Garden feeders 08:31). Each card has a habitat stamp, a count tag and **Add one more**, which adds one bird, updates the count line and shows a toast ("Wren ×3 at Garden feeders.").
- **Log a sighting** — opens a three-field form: Species (with error "Name the bird you saw, for example “Wren”."), Count stepper (44×44 minus/plus, minus disabled at 1, plus disabled at 99) and Place (Garden feeders / Mill pond / Oak copse). **Save sighting** shows "Saving…" for 500ms with Save and Cancel disabled, then adds a new card at the top or merges into the same species and place today, closes and resets the form, shows a toast and focuses the saved card's **Add one more**. Examples: "Saved Pied wagtail ×3 at Mill pond." and "Saved Wren ×2 more at Garden feeders.".
- **Life list** — first open shows three skeleton cards with `aria-busy="true"` and "Opening the field notebook…" for 650ms, then six species with first-seen dates and counts (Wren, Robin, Blue tit, Goldfinch, Great tit, Heron; "6 species · 6 sightings · 12 birds logged"). Filters **All 6 / Garden 3 / Water 2 / Wood 1 / Rare 0** filter the rows; **Rare** shows the designed empty state ("No rare birds on your list yet.") with the feather-and-binoculars drawing and **Show all species**.
- **Places** — a self-made sketch map with three marigold pins and a caption, then three place cards with computed totals (Garden feeders ×9, Mill pond ×2, Oak copse ×1; "3 places · 12 birds logged"). **Log from here** switches to Today, opens the form with Place preset and shows "Logging at Mill pond.".
- **Tabs** — Today / Life list / Places at the bottom, 64px tall, each with a self-made icon and a 4px marigold rule on the active tab; switching moves focus to the panel heading.

## Measured results

Measured in headless Chromium 161.0.8219.4 (Playwright 1.66.1) at 360×800 and 1440×800, device pixel ratio 1. Raw numbers are in `designs/001-bird-log/measurements.json`.

| Check | 360px | 1440px |
|-------|-------|--------|
| Horizontal overflow (scrollWidth vs viewport) | 360 vs 360 (none) | 1440 vs 1440 (none) |
| Text contrast, lowest ratio | 5.71:1 (`#0B6B66` on `#EFF4F2`, `span.memo__label` 12px 500); 0 of 27 fail | 5.71:1; 0 of 27 fail |
| Text contrast, other tabs (interactions) | Life list 6.21:1 (0/40), Rare empty 6.06:1 (0/19), Places 6.21:1 (0/25) | same tokens |
| Tap targets under 44×44 (visible on load) | 0 of 8; smallest 111×44 | 0 of 8; smallest 111×44 |
| 200% zoom at 1440 | n/a | layout 720px, scrollWidth 1440, 0 clipped, 0 off-screen (pass) |
| Console / page / request errors | 0 | 0 |
| Dead controls (reload before each) | 21 sweeps, 0 dead | same build |
| Fonts in use | Gabarito, Atkinson Hyperlegible, Spline Sans Mono (5 faces) | same |
| Slop rules `S-01` to `S-24` | 0 findings | 0 findings |
| Reduced motion (elements with motion) | pass: 0 | pass: 0 |
| First-viewport working control | `Add one more` (Wren) at y=457: ×2→×3, 6→7 birds, toast | same |

Taste signals: `warmDefault.hit: false` (paper `#FBFDFC` hue 150, stage `#D9E6E2` hue 162, marigold hue 44), `editorialHero.hit: false` (h1 28px Gabarito, not serif), `numberedProof: 0`, `twoPriceCards: 0`, `productUi`: 4 controls in main and 4 in the first viewport (plus 3 bottom tabs and the skip link = 8 visible controls), `visualMix`: images 0, illustrations 1 (104×76 wren memo), keyframes `["rise"]` observed with 3 animated rows on load (the stylesheet also defines `pop`, `toast-in`, `shimmer` for their states), textures 0 at 360 / 1 at 1440 (stage contour pattern). App signals: `appType: mobile-app`, `fakeChrome: []`, `statCardRows: []`, `placeholderLinks: []`, `missingAnchorTargets: []`, `bottomNavs`: 1 (`nav.tabbar`, 3 items), density: h1 28px, body sizes 11/12/13px with median 13px, field cards 121px, headings 17px. Copy signals: `loremHits: []`, `placeholderNameHits: []`, `vagueControls: []`.

Interaction checks (`interactions` in `measurements.json`): all 13 keys pass — `firstViewportControl`, `increment`, `tabs`, `lifeList`, `lifeFilters`, `logForm`, `logMerge`, `places`, `contrastByTab`, `deadControls` (21/21 changed), `workingControls`, `copyLabels`, `states` (empty, loading, error, disabled, success all reached).

Token audit: 104 tokens, 104 used, 0 unused, 0 undefined; 0 raw hex/rgb/hsl in `styles.css` and `index.html`; 0 raw px outside the 640px media query (the stage pattern is a URL-encoded SVG data URI).

## References (B-004)

| # | Reference | Borrowed trait | Why it fits | Where it shows |
|---|-----------|----------------|-------------|----------------|
| 1 | eBird (https://ebird.org) | Layout: species checklist rows pairing name with count, place and date/time in one compact line. | Birders already read checklists that way; no tutorial needed. | Sighting and life-list cards with mono meta. |
| 2 | AllTrails (https://www.alltrails.com) | Color: forest green and sunshine yellow on clean white, small rounded tags for stats. | Sunlit phone legibility and one clear "go" action; reads outdoors, not generic blue travel. | Teal/ink on white, marigold primary and active tab rule, amber count tags, green map with marigold pins. |
| 3 | Things 3 for iPhone (Cultured Code, https://culturedcode.com/things/) | Layout and motion: bottom tab bar, large primary add action, short press/stamp feedback on completion. | One-thumb logging outdoors; a tap needs an obvious physical answer. | 3-tab 64px bottom bar, 52px Log a sighting, 2px press shift, count-tag pop. |

No reference's colors, fonts, copy or icons are reused.

## Fonts and credits

- **Gabarito** 600/700 (`fonts/gabarito-600.woff2`, `fonts/gabarito-700.woff2`), **Atkinson Hyperlegible** 400/700 (`fonts/atkinson-400.woff2`, `fonts/atkinson-700.woff2`), **Spline Sans Mono** 500 (`fonts/spline-mono-500.woff2`). Files are copied unmodified from the Fontsource npm packages (`@fontsource/gabarito` 6.0.0, `@fontsource/atkinson-hyperlegible` 6.0.0, `@fontsource/spline-sans-mono` 6.0.1) under the SIL Open Font License 1.1. The full license ships with those packages.
- **Illustrations: self-made SVG for this demo** — the wren mark (header), the wren-on-a-twig drawing (field memo), the leaf/wave/tree stamp glyphs, the feather-and-binoculars empty drawing, the three-pin sketch map, and the three tab icons.

## Reproduce

From this folder (`examples/wren`):

```sh
npm install
npx playwright install chromium
npm run verify
```

`npm run verify` runs `verify.mjs` with `interactions.mjs`: it measures 360 and 1440, writes `designs/001-bird-log/review-360.png` and `review-1440.png`, `designs/001-bird-log/measurements.json`, and the five 360px state screenshots, and prints one summary line per width. It needs a Chromium that can launch (in the sandbox, `source /tmp/chromium-env.sh` first).

## Honest notes

- Wren is a fictional demo product. All data is sample content labeled "Sample field notes", lives in memory and resets on reload.
- The 650ms Life list opening wait and the 500ms saving wait are local demo timers, not network requests. That is why Today list loading/error, Life list error and Places empty/loading/error are marked n/a with reasons (ST-001 to ST-003, ST-009 to ST-012).
- "Rare" is a filter with no sample species tagged rare, so the empty state is always reachable; Places is a fixed list of three demo stops that cannot be added or removed. There is no delete or edit: counts only grow and new sightings are added.
- The design, direction, checklist and review files were written as part of the round 3 owner walkthrough (owner Teck); the checklist answers were filled by the owner, not by an independent user.
- New species added in the demo get a sample clock time starting at 10:05 and stepping 7 minutes per new card, so the list stays in a morning-walk order without using the real clock.
