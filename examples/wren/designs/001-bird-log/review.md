# Review: Wren bird log

> Design folder: designs/001-bird-log | Verdict: **PASS** | Date: 2026-12-29
> Constitution: v3.0.0 (Design Kit v0.3.0 baseline A-001 to A-008, B-001 to B-005, S-01 to S-24) | Surface: mobile app screen (`data-app-type="mobile-app"`)
> Viewports: 360px, 1440px | Screenshots: `review-360.png` (360×800), `review-1440.png` (1440×800); states: `state-loading-360.png`, `state-life-list-360.png`, `state-life-empty-360.png`, `state-places-360.png`, `state-log-form-360.png` | Raw data: `measurements.json` (Chromium 161.0.8219.4)
> Rule: FAIL if any CRITICAL or HIGH finding exists. Result: 0 critical, 0 high, 0 medium, 0 low, 0 slop findings.

## 1. Verdict

**PASS** — 0 critical, 0 high, 0 medium, 0 low. All 24 slop rules pass, B-001 to B-005 pass, every measurable check is green, and all 21 control sweeps changed the screen.

## 2. The bar to clear (constitution section 5)

Named idea from `direction.md` (B-001):

> The phone bird log that turns a sighting into three taps and stamps each species onto a hand-drawn life list.

| Question | Answer (specific, with selector or measured evidence) | Result |
|----------|------------------------------------------------------|--------|
| What is the one thing you remember? | The hand-drawn wren (104×76 self-made SVG in the "Field memo" panel, `figure.memo`) followed by the field cards: a leaf / wave / tree stamp in a 36px disc, the species in Gabarito 17px, the place and time in mono, and an amber count tag that pops. Tapping Wren's **Add one more** at y=457 in the 360×800 viewport turns `×2` into `×3`, moves `#today-count` from "3 sightings · 6 birds logged today" to "3 sightings · 7 birds logged today", and writes "Wren ×3 at Garden feeders." in the toast. The idea carries to the other tabs: the Life list opens with three paper skeletons and stamps each species "First seen 29 Dec 2026", and the Rare filter answers with a self-made feather-and-binoculars drawing, "No rare birds on your list yet." and a way back. | Pass |
| Where does the page show the product doing its job? | The working app is the product, and it is in the first viewport: `#today-list` renders 3 `[data-row]` sighting cards (Wren ×2, Robin ×1, Blue tit ×3), `#today-count` is computed from them, and 4 controls sit in `main` (Log a sighting + 3 Add one more) plus 3 bottom tabs. Every task works in Chromium: `#log-open` opens the form and **Save sighting** adds "Saved Pied wagtail ×3 at Mill pond." (`s7` at 10:05, 4 sightings · 9 birds, Life list grows to 7 species), the same species and place merges ("Saved Wren ×2 more at Garden feeders.", ×4), the five habitat filters filter 6/3/2/1/0 species, and **Log from here** on Mill pond opens Today with the Place select preset and the toast "Logging at Mill pond.". 21 of 21 controls change visible state. | Pass |

### References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait | Why it fits | Where it shows on screen | Result |
|---|------------------------------------------|----------------|-------------|--------------------------|--------|
| 1 | eBird (https://ebird.org) | Layout: species checklist rows pairing a bird name with a count, a place and a date/time in one compact line. | Birders already read checklists that way, so Today and the life list need no tutorial. | `.sighting` cards (name → "Garden feeders · 09:42" → ×2 tag) and `.life-row` cards ("First seen 29 Dec 2026" + "Garden feeders · 1 sighting" + ×2); mono meta in `--font-mono`. | Pass |
| 2 | AllTrails (https://www.alltrails.com) | Color: forest green and sunshine yellow on clean white, with small rounded tags for stats. | An outdoors app needs sunlit legibility on a phone and one clear "go" action; forest plus marigold reads as a trail app, not a generic blue travel app. | `--color-teal` #0B6B66 and ink #14352C on white / paper #FBFDFC; marigold #F0B100 on `#log-open` and the active tab rule; `--color-tag` #FFE9A8 count tags; green trees and marigold pins on `.map`. | Pass |
| 3 | Things 3 for iPhone (Cultured Code, https://culturedcode.com/things/) | Layout and motion: a bottom tab bar with a large primary add action and a short press/stamp response when an item is completed. | Logging must work one-thumbed outdoors, and a tap needs an obvious physical answer. | `nav.tabbar[data-bottom-nav]` with 3 tabs at 64px and a 4px marigold rule; `#log-open` full-width 52px primary; 2px press shift; `@keyframes pop` on `.tag--count` after Add one more. | Pass |

All three references are named real products with URLs, a specific borrowed trait and a fit reason; all three traits are visible on the running screen. No generic or unnamed reference is used.

### Copy pass (B-005)

| Check | Evidence (quote the string and selector) | Result |
|-------|-------------------------------------------|--------|
| No lorem ipsum, filler, "coming soon" or placeholder names | Verifier `copySignals` at 360 and 1440: `loremHits: []`, `placeholderNameHits: []`, `fillerHits: []`; `interactions.copyLabels`: `lorem: false`, `placeholderNames: false`. Names are real species (Wren, Robin, Blue tit, Goldfinch, Great tit, Heron, Pied wagtail) and real places (Garden feeders, Mill pond, Oak copse). | Pass |
| Every button, tab and menu label names what really happens | Clicked every control in the 21-sweep and the scripted flows: "Log a sighting" opens/closes the form, "Add one more" adds one bird, "Save sighting" saves (or shows the error), "Cancel" closes, "Decrease count" / "Increase count" step the count, "Show all species" leaves the empty state, "Log from here" opens Today with the place preset, tabs switch panels. `interactions.copyLabels`: `vagueLabels: []`; verifier `copySignals.vagueControls: []`. | Pass |
| Every headline names one concrete thing | `h1#today-title` "Today's sightings"; `h2#today-list-title` "Logged today"; `h1#life-title` "Life list" (plus the empty headline "No rare birds on your list yet."); `h1#places-title` "Places". No slogan or mood headline. | Pass |
| Every number, price, count and claim is true, computed, or marked sample | `#today-count` sums the today rows: 2 + 1 + 3 = 6 birds, 3 sightings; after Add one more it reads 7 birds; after saving Pied wagtail ×3 it reads "4 sightings · 9 birds logged today". `#life-count` is "6 species · 6 sightings · 12 birds logged" and grows to "7 species · 7 sightings · 15 birds logged" after that save. Filter labels are computed counts 6/3/2/1/0. `#places-count` is "3 places · 12 birds logged" with rows ×9, ×2, ×1 and moves to 13 and ×10 after Add one more. The header tag and the Places note say "Sample field notes"; no ratings, user counts or uptime. | Pass |

No copy finding: no filler, no vague label, no label that promises something else, no invented number. The copy pass stands.

## 3. Measured checks

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none | 360 vs 360 | 1440 vs 1440 | Pass |
| Text contrast (lowest ratio) | >= 4.5:1 | 5.71:1 (`span.memo__label`, `#0B6B66` on `#EFF4F2`, 12px 500), 0/27 fail | 5.71:1, 0/27 fail | Pass |
| Text contrast on other tabs (interactions) | >= 4.5:1 | Life list 6.21:1 (0/40), Life list Rare empty 6.06:1 (0/19), Places 6.21:1 (0/25) | same tokens | Pass |
| Tap targets under 44x44px | 0 | 0 of 8 visible on load; smallest 111×44 ("Add one more") | 0 of 8; smallest 111×44 | Pass |
| 200% zoom: sideways scroll / clipped text | none | n/a | layout 720px, scrollWidth 1440, 0 clipped, 0 off-screen | Pass |
| Console errors / page errors / failed requests | 0 | 0 | 0 | Pass |
| Dead controls (used every control once) | 0 | 21 sweeps, 0 dead | same build | Pass |
| Empty state shown | yes | Life list Rare filter: "No rare birds on your list yet." / "Rare visitors land here when you log one. Try the pond at first light." / "Show all species" (0 rows, #life-empty visible) | same | Pass |
| Loading state shown | yes | Life list first open: 3 skeleton cards, `#life-body[aria-busy="true"]`, "Opening the field notebook…", 650ms | same | Pass |
| Error state shown | yes | Form empty submit: "Name the bird you saw, for example “Wren”.", `aria-invalid="true"`, focus on `#species` | same | Pass |
| Disabled state shown | yes | Minus button disabled at count 1; Save reads "Saving…" disabled and Cancel disabled for 500ms while the form is aria-busy | same | Pass |
| Success state shown | yes | Add one more ×2→×3 + toast; save "Saved Pied wagtail ×3 at Mill pond."; merge "Saved Wren ×2 more at Garden feeders."; Log from here "Logging at Mill pond." | same | Pass |
| Images / drawn illustrations / product UI on screen | product visible | 0 `<img>`; 1 illustration 104×76 visible (wren memo) + map and empty art on their tabs; 4 controls in main, 4 in first viewport, 8 visible incl. tabs | same | Pass |
| Motion and reduced motion | on, off under reduce | 3 rows rise 0.2s at load; `transition` hover 140ms; reduced motion: 0 elements with motion | same | Pass |
| Active app column width | mobile app | full-bleed 360px | 390px column centered on the mist stage | Pass |

### App screen checks

| Check | Target | Measured / evidence | Result |
|-------|--------|---------------------|--------|
| App type and chrome (`S-19`, `S-23`) | mobile app: app header + bottom tab bar; no fake chrome, hero or marketing footer | `data-app-type="mobile-app"`, `appType: mobile-app`, `fakeChrome: []`; header = wren mark + "Wren" + "Saturday 29 December" + "Sample field notes" tag; `nav.tabbar[data-bottom-nav]` with 3 tabs at 64px and 4px marigold rule; no `[data-titlebar]`, `[data-window-controls]`, `[data-device-status]`, browser bar or phone bezel; footer is one 12px credit line inside the scroll area. | Pass |
| Density (`S-23`) | body 13-16px, workspace headings 18-28px, h1 <= 40px | `h1` 28px Gabarito 700; headings: "Logged today" 17px, species 17px, form title 18px; body sizes in main 11/12/13px, median 13px (eyebrows 11px, tags 13px, meta 13px, body 13px, controls 15px); field cards 121px tall at 360px (mobile cards, not desktop table rows); 16px content padding, 12px gaps. | Pass |
| First-viewport working control (`S-24`) | before → after with selector | 360×800: `#today-list [data-action="more"]` on the Wren card at y=457; before ×2 / "3 sightings · 6 birds logged today"; click → ×3 / "3 sightings · 7 birds logged today" / toast "Wren ×3 at Garden feeders."; focus stays on the same button (`s4`). | Pass |
| Lists, tables and forms states (`S-22`) | each list/table/form reaches empty, loading, error, disabled, success, or n/a: reason | Today cards: empty/loading/error n/a — three sample rows at boot, in-memory data, list only grows (ST-001 to ST-003). Log form: error (empty species), disabled/busy (minus at 1; Saving…), success (add new, merge). Life list: loading (650ms skeletons), empty (Rare + habitat copy), error n/a (computed from memory, ST-009). Places: fixed list of three demo stops, empty/loading/error n/a (ST-010 to ST-012), success via Log from here. | Pass |
| Stat-card rows (`S-20`) | 0 | `statCardRows: []`; the count line is one 13px text line computed from rows. | Pass |
| Control click-through (`S-21`) | control → label → visible result | 21 sweeps with a reload before each: skip link → `#main`; Log a sighting → form opens; 3 Add one more → count + toast; 3 tabs → panel switch; Increase/Decrease count → value; Save sighting → error; Cancel → form closes; 5 filters → rows/empty; Show all species → rows return; 3 Log from here → Today + preset. 0 dead; `placeholderLinks: []`, `missingAnchorTargets: []`. | Pass |

## 4. Slop list (constitution section 4)

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero | Pass | `gradients: 0` at both widths; the app has no background-image; the stage uses a flat `#D9E6E2` fill plus a self-made SVG contour pattern at >640px. |
| S-02 | Three icon cards in a row | Pass | `threeItemRows: 0`; the three bottom tabs are 64px tall, below the 80px card threshold, and have no card chrome. |
| S-03 | Fake stat cards | Pass | `bigNumbers: 0`; counts are 13px text computed from data; no user counts, ratings or uptime. |
| S-04 | Emoji in headings, buttons or titles | Pass | `emojiCount: 0`; icons are inline SVG, not glyphs. |
| S-05 | Everything centered | Pass | 11 measured text blocks, 11 start-aligned, 0 centered; the empty panel centers only its own art and copy. |
| S-06 | Glass blur panels | Pass | `backdropBlur: 0`; every surface is a solid color token. |
| S-07 | Inter as the only font | Pass | Gabarito (6 text nodes), Atkinson Hyperlegible (11), Spline Sans Mono (10); 5 faces loaded; no Inter. |
| S-08 | Gradient logo wordmark | Pass | "Wren" is ink Gabarito text beside a flat two-colour SVG wren; no `background-clip: text`, 0 SVG gradients (`svg.gradients` 0). |
| S-09 | Filler copy | Pass | `fillerHits: 0`; no "unlock", "level up", "seamlessly", "AI-powered". |
| S-10 | Generic stock hero art | Pass | `images: 0`; wren mark, wren memo, stamps, feather + binoculars and map are self-made SVG with labels and credit lines. |
| S-11 | Default Tailwind indigo/slate palette | Pass | `defaultPaletteHits: []`. |
| S-12 | Pill badge eyebrow above the title | Pass | `pillCount: 0`; tags are 4px radius, buttons 8-10px; no rounded-full text element. |
| S-13 | Cream + terracotta "warm" default palette | Pass | `warmDefault.hit: false`; paper #FBFDFC (hue 150) and stage #D9E6E2 (hue 162) are cool; marigold #F0B100 is hue 44 (not rust), crimson #A3123A is hue 343. |
| S-14 | Oversized editorial serif hero with no visual anchor | Pass | h1 28px Gabarito 700 (not serif); first viewport has 1 illustration and 4 controls; `editorialHero.hit: false`. |
| S-15 | Product landing page that never shows the product working | Pass | Not a landing page: it is the working app. 3 sighting cards, count line, Log a sighting, 3 Add one more buttons and 3 tabs are live in the first viewport; 21 controls change state. |
| S-16 | Entire look made of words and rules | Pass | 1 illustration 104×76 visible at load (wren memo; plus map 320×170 and empty art on their tabs), 4 controls in main, 3 rows animate with `rise`; stage pattern is 1 texture at 1440px. |
| S-17 | Numbered 1-2-3 "how it works" list as main proof | Pass | `numberedProof: 0`; no ordered list. |
| S-18 | Two pricing cards side by side | Pass | `twoPriceCards: 0`; no prices or plans. |
| S-19 | Fake or decorative chrome | Pass | `appType: mobile-app`, `fakeChrome: []`; no title bar, window controls, browser bar or device status bar; header and bottom nav are real functional chrome. |
| S-20 | Rows of big stat cards as the dashboard | Pass | `statCardRows: []`; first content is the memo, the primary action and field cards. |
| S-21 | Dead controls | Pass | 21 control sweeps (every visible control on Today, in the open form, on Life list, in the empty state and on Places), 0 dead; `placeholderLinks: []`, `missingAnchorTargets: []`. |
| S-22 | List, table or form without its states | Pass | Empty: Rare filter designed panel, habitat copy for other empty filters. Loading: Life list 3 skeletons, 650ms, aria-busy. Error: form empty species + aria-invalid. Disabled: minus at 1, Saving… + Cancel disabled. Success: add one more, save new, save merge, Log from here. n/a: Today list empty/loading/error and Places empty/loading/error with reasons in ST-001..ST-003, ST-009..ST-012. | Pass |
| S-23 | Marketing chrome or density inside an app screen; chrome that does not fit the app type | Pass | Mobile app chrome: header + 64px bottom tab bar with 3 tabs (Today, Life list, Places), no hero, no marketing footer, no fake phone frame or status bar; h1 28px, headings 17px, median body 13px, cards 121px; the mist stage sits outside the app column. | Pass |
| S-24 | Static app mock with no working task control | Pass | First-viewport control at 360px: Wren "Add one more" at y=457 changes ×2→×3, the count line and the toast; all 21 visible controls change data or view. | Pass |

## 5. Constitution check

| Rule | Result | Evidence |
|------|--------|----------|
| C-001 | Pass | Today's field cards are the first content: 3 cards with stamp, species, place/time, ×n tag and Add one more. |
| C-002 | Pass | No stat cards, charts, marketing copy, fake phone chrome or website footer; one 12px credit line inside the app. |
| C-003 | Pass | Marigold only on `#log-open` and the 4px active tab rule; Save is teal; secondary actions are ghost outline. |
| B-001 | Pass | Named idea quoted in section 2; every tab serves it. |
| B-002 | Pass | Working Today cards, form, life list and places in the first screen; 21 controls all change state. |
| B-003 | Pass | Both bar questions answered with selectors and measured values. |
| B-004 | Pass | eBird, AllTrails, Things 3 for iPhone with borrowed trait, fit reason and where each shows; all visible. |
| B-005 | Pass | Copy pass table above; 0 filler, 0 lorem, 0 placeholder names, 0 vague labels, 0 invented numbers; labels match real actions. |
| A-001 | Pass | Lowest 5.71:1, 0 failures of 27 on load; every tab 0 failures (6.21 / 6.06 / 6.21). |
| A-002 | Pass | No sideways scroll at 360 or 1440. |
| A-003 | Pass | 0 failures of 8 visible tap targets, smallest 111×44; form controls 44px+ and inputs 48px. |
| A-004 | Pass | 200% zoom at 1440: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen. |
| A-005 | Pass | 3px teal outline with 2px offset (inset on tabs and stepper); skip link visible on focus. |
| A-006 | Pass | Loaded panel: one h1, h2, h3×3; landmarks header/main/footer/nav = 1/1/1/1; 0 unnamed controls. |
| A-007 | Pass | Reduced motion: 0 elements with motion. |
| A-008 | Pass | Empty, loading, error, disabled and success states all reached; n/a rows explain why. |
| S-01..S-12 | Pass | All 12 family-1 rules pass: 0 gradients, 0 three-item card rows, 0 big numbers, 0 emoji, 0 centered blocks, 0 backdrop blur, 3 font families, flat wordmark, 0 filler, self-made art, no default palette, 0 pills. |
| S-13..S-18 | Pass | All 6 family-2 rules pass: cool mist/paper palette, 28px non-serif h1, working product, illustration + motion + UI, 0 numbered proofs, 0 price cards. |
| S-19..S-24 | Pass | All 6 family-3 rules pass: no fake chrome, 0 stat-card rows, 21/21 controls work, states for Today/form/life list/places, mobile chrome and density, working task control at y=457. |

All 24 slop rules (`S-01` to `S-24`) and all bar rules (`B-001` to `B-005`) are Pass; the full 40-row gate is in `direction.md` section 13 and matches this table.

## 6. Findings

| ID | Severity | Rule / Requirement | Finding | Where (selector or file) | Fix |
|----|----------|--------------------|---------|--------------------------|-----|
| — | — | — | None. 0 critical, 0 high, 0 medium, 0 low. | — | — |

## 7. What works (keep)

- The field card: stamp disc, species in Gabarito, place and time in mono, amber count tag and one 44px "Add one more" tap that pops the tag, updates the count line and writes a toast.
- Three taps to log: "Log a sighting" → type the species → "Save sighting"; a new species lands at the top with "Saved Pied wagtail ×3 at Mill pond." and the Life list gains it, while the same species and place merge into the existing card.
- The Life list opens with three paper skeletons and a 650ms aria-busy wait, then shows six species with computed first-seen dates and live habitat counts; the Rare filter shows the self-made feather-and-binoculars empty state with a working way back.
- Places derives its totals from the same sightings (9 + 2 + 1 = 12) and its "Log from here" buttons open Today with the place preset.
- The app column is a real phone shell at both widths: 360px full-bleed with an internal scroll area and a fixed 3-tab bottom bar, and a 390px rounded column on the mist contour stage at 1440px; both review screenshots are exactly 360×800 and 1440×800.
- Every token pays for itself (104 tokens, 104 used, 0 undefined); no raw hex, rgb or hsl in `styles.css` or `index.html`; the only raw px is the 640px media query.

## 8. Next action

- The owner checks the page in a browser at `examples/wren/index.html` (or the hosted copy) and confirms the feel before sharing it.
- When hosting, copy `index.html`, `styles.css`, `app.js`, `fonts/` (5 `.woff2` files) and `designs/001-bird-log/tokens.css` with the same relative paths (`fonts/...` and `designs/001-bird-log/tokens.css`).
- If Wren later gets a network or real data, replace the local Life list opening wait and form saving wait with the real requests and turn ST-002, ST-009 into real states.
