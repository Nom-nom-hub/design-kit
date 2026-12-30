# Review: Paper Spoon landing page (before)

> Design folder: none (this is the unprocessed "before" page) | Verdict: FAIL | Date: 2026-12-29
> Constitution: v1.0.0 (`examples/potluck/.designkit/memory/constitution.md`) | Viewports: 360px, 1440px | Screenshots: `before/screenshots/before-360.png`, `before/screenshots/before-1440.png`
> Rule: FAIL if any CRITICAL or HIGH finding exists. Fix, then re-review until PASS.
> Graded from the running page `before/index.html` in headless Chromium 161.0.8219.4 (Playwright 1.66.1) by `verify.mjs`. Raw numbers: `before/measurements.json`. Nothing here is estimated.

## 1. Verdict

**FAIL** — 19 critical, 3 high, 0 medium, 0 low.

The page is a textbook generic AI landing page: all 12 slop rules fail, 27 of 63 text nodes miss the contrast floor, the page scrolls sideways on a phone, and it has no working states. The fix is not a patch list; it is a new design run from the constitution (`designs/001-potluck-landing/`), which produced the `after/` build that passes (`designs/001-potluck-landing/review.md`).

## 2. Measured checks

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none | 904 vs 360 (2.51×) | 1440 vs 1440 | Fail |
| Text contrast (lowest ratio) | >= 4.5:1 | 1:1; body lowest 1.74:1; 27 of 63 nodes fail | same 27 of 63 fail | Fail |
| Tap targets under 44x44px | 0 | 14 of 15 fail; smallest 58×27.5 | 15 of 15 fail; smallest 46×23.5 | Fail |
| 200% zoom at 1440: sideways scroll / clipped / off-screen text | none | n/a | layout 720; scrollWidth 1808; 0 clipped; 7 off-screen | Fail |
| Console errors, page errors, failed requests | 0 | 2 events | 2 events | Fail |
| Empty state shown | yes | no form, no empty state | no | Fail |
| Error state shown | yes | no form, no error state | no | Fail |
| Fonts in use | two families | Inter only (63 text elements; faces 400, 700, 800) | same | Fail |
| Keyboard focus outline (first 4 tab stops) | >= 2px, >= 3:1 | browser default: auto 1px rgb(16, 16, 16), offset 1px | same | Fail |
| Landmarks / unnamed controls | header, main, footer; 0 unnamed | header 1, nav 1, main 0, footer 1; 0 unnamed | same | Fail |

Console and request errors (both widths): `file:///…/before/js/app.js net::ERR_FILE_NOT_FOUND` reported as a failed request and as a console error "Failed to load resource: net::ERR_FILE_NOT_FOUND".

At 200% zoom at 1440px, these 7 text elements sit off-screen (right edge in zoomed px, window is 1440 wide): "50K+" 1574, "Happy Cooks" 1453, "Cook Mode" 1534, "Cook with confidence using a distraction-free view…" 1534, "🍽️" 1562, "Enjoy" 1562, "Cook amazing meals and share them with everyone." 1562.

## 3. Slop list (constitution section 4)

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero | FAIL | `section.hero` background `linear-gradient(135deg, rgb(102, 126, 234) 0%, rgb(118, 75, 162) 52%, rgb(37, 99, 235) 100%)`, 1,193,670 px² at 1440 (363,015 at 360); `section.cta-band` adds a second purple/blue gradient (563,040 px²). |
| S-02 | Three icon cards in a row | FAIL | Three equal 3-card rows: `div.stats` (3×244px), `div.cards` (3×240px: "📸 Scan Cards", "🔗 Import Links", "🍳 Cook Mode"), `div.how-steps` (3×244px: "📷 Upload", "✨ Organize", "🍽️ Enjoy"). |
| S-03 | Fake stat cards | FAIL | "10,000+ Recipes Saved", "4.9/5 Average Rating", "50K+ Happy Cooks" in 3 stat cards; no source exists for any number. |
| S-04 | Emoji in headings, buttons or titles | FAIL | 10 emoji: badge "✨ New: AI-powered recipe magic"; h2 "✨ Features"; card icons 📸 🔗 🍳; h2 "🚀 How it Works"; step icons 📷 ✨ 🍽️; h2 "💰 Pricing". |
| S-05 | Everything centered | FAIL | 35 of 35 leaf text blocks use `text-align: center` (hero, section heads, cards, steps, pricing, footer). |
| S-06 | Glass blur panels | FAIL | `span.badge` backdrop-filter `blur(12px)`, rgba(255,255,255,0.16); `div.glass-panel` `blur(18px)`, rgba(255,255,255,0.14) over the gradient CTA band. |
| S-07 | Inter as the only font | FAIL | Body family Inter, all headings Inter, 63 text elements resolve to Inter; loaded faces Inter 400, Inter 700, Inter 800. |
| S-08 | Gradient logo wordmark | FAIL | `a.logo` "PaperSpoon" is gradient-clipped text (`background-clip: text`, rgb(99,102,241) → rgb(168,85,247), 5,047 px²). Fallback color equals the background, measured contrast 1:1. |
| S-09 | Filler copy | FAIL | 9 hits: "Unlock the Power of Your Recipes", "Revolutionize the way you cook", "Seamlessly organize", "take your kitchen to the next level", "seamlessly level up", "Ready to Unlock Your Kitchen's Potential", "elevating their meals", "AI-powered recipe magic", "revolutionize your recipe collection". |
| S-10 | Generic stock hero art | FAIL | An 880×300 inline SVG labelled "Abstract gradient rocket illustration" with 4 gradients on purple blobs. |
| S-11 | Default Tailwind indigo/slate palette | FAIL | 10 default hex values in use: #6366f1, #8b5cf6, #667eea, #764ba2, #2563eb, #0f172a, #64748b, #94a3b8, #e2e8f0, #f8fafc. |
| S-12 | Pill badge eyebrow above the title | FAIL | `span.badge` 249×38 capsule "✨ New: AI-powered recipe magic" above the H1, frosted fill; 10 capsule-shaped controls in total (badge, pill buttons, round icon discs). |

## 4. Constitution check

| Rule | Result | Evidence |
|------|--------|----------|
| C-001 | Fail | The first viewport leads with an abstract rocket SVG and the filler headline "Unlock the Power of Your Recipes"; no real product content. |
| C-002 | Fail | Purple/blue gradient hero (S-01), glass panels (S-06) and default indigo palette (S-11); a near-black #0f172a text color is used. |
| C-003 | Fail | 35 of 35 text blocks centered; no left-aligned copy, no 36rem measure. |
| C-004 | Fail | One family (Inter) for headings and body (S-07). |
| A-001 | Fail | 27 of 63 text nodes below floor at both widths. Lowest 1:1 (`a.logo` on same-color background). Body lowest 1.74:1 (`a.nav-cta` "Get Started": #94A3B8 on #6366F1, 13px). Stat labels 2.45:1, muted paragraphs and footer links 2.56:1, hero subcopy 2.93:1, ghost button 2.97:1, badge 2.89:1, CTA band copy 2.80:1, primary buttons 4.47:1 (white on #6366F1, 14px). |
| A-002 | Fail | At 360px: scrollWidth 904 vs 360. The hero SVG is 880px wide and two rows keep `min-width: 780px` (stat cards and steps). At 1440px: 1440 vs 1440. |
| A-003 | Fail | 360px: 14 of 15 controls under 44×44; nav links 27.5px tall (58–98px wide), `a.logo` 140.2×36, nav CTA 90×27.5, primary buttons 43px tall, "Start Your Free Trial" 170×41, footer links 43px tall. 1440px: 15 of 15 fail, smallest 46×23.5. |
| A-004 | Fail | 200% zoom at 1440px: layout 720, document scrollWidth 1808, 7 text elements off-screen (right edges 1453–1574). |
| A-005 | Fail | No focus styles in the page. First 4 tab stops get the browser default `auto 1px rgb(16, 16, 16)`, offset 1px: under the 2px floor, and a 1px dark ring on #6366F1/#667EEA fills does not reach 3:1. |
| A-006 | Fail | No `main` landmark (header 1, nav 1, main 0, footer 1). Headings are otherwise ordered (one h1, five h2, seven h3) and all controls have accessible names. |
| A-007 | Pass | The page has no transitions, animations or keyframes, so there is no non-essential motion to turn off. |
| A-008 | Fail | No empty, error, success or disabled state exists; the page has no form or dynamic part (`<form>` count 0). |
| S-01 | Fail | See section 3. |
| S-02 | Fail | See section 3. |
| S-03 | Fail | See section 3. |
| S-04 | Fail | See section 3. |
| S-05 | Fail | See section 3. |
| S-06 | Fail | See section 3. |
| S-07 | Fail | See section 3. |
| S-08 | Fail | See section 3. |
| S-09 | Fail | See section 3. |
| S-10 | Fail | See section 3. |
| S-11 | Fail | See section 3. |
| S-12 | Fail | See section 3. |

## 5. Findings

| ID | Severity | Rule / Requirement | Finding | Where | Fix |
|----|----------|--------------------|---------|-------|-----|
| F-01 | CRITICAL | S-01 | Purple/blue gradient hero: `linear-gradient(135deg, rgb(102,126,234), rgb(118,75,162) 52%, rgb(37,99,235))`, 1,193,670 px² at 1440. | `section.hero` | Solid `--color-bg`; no gradients. |
| F-02 | CRITICAL | S-02 | Three equal icon-card rows: `div.stats`, `div.cards`, `div.how-steps` (3 cards each, 240–244px). | `div.cards`, `div.how-steps`, `div.stats` | Replace with a left-aligned ruled list; no 3-column cards. |
| F-03 | CRITICAL | S-03 | Fake stat cards: "10,000+ Recipes Saved", "4.9/5 Average Rating", "50K+ Happy Cooks"; numbers unsourced. | `div.stats` | Remove; show only true or clearly marked sample facts. |
| F-04 | CRITICAL | S-04 | 10 emoji in headings, badge, cards and steps ("✨ Features", "🚀 How it Works", "💰 Pricing", 📸 🔗 🍳 📷 ✨ 🍽️). | `h2`, `span.card-icon`, `span.emoji`, `span.badge` | Remove every emoji; use text markers. |
| F-05 | CRITICAL | S-05 | Everything centered: 35 of 35 text blocks. | page CSS | Left-align all text; cap paragraphs at a measure. |
| F-06 | CRITICAL | S-06 | Glass blur panels: `span.badge` blur(12px), `div.glass-panel` blur(18px) over the gradient band. | `span.badge`, `div.glass-panel` | Opaque cards; no `backdrop-filter`. |
| F-07 | CRITICAL | S-07 | Inter only: 63 text elements Inter; loaded faces Inter 400/700/800. | `body`, headings | Two families: display serif plus text sans. |
| F-08 | CRITICAL | S-08 | Gradient wordmark `a.logo` ("PaperSpoon"), gradient-clipped text; measured contrast 1:1. | `a.logo` | Plain ink wordmark in the display serif. |
| F-09 | CRITICAL | S-09 | Filler copy, 9 hits ("Unlock the Power of Your Recipes", "Revolutionize…", "Seamlessly organize", "take your kitchen to the next level", "seamlessly level up", "Unlock Your Kitchen's Potential", "elevating", "AI-powered recipe magic"). | hero, section heads, CTA band | Real product copy with concrete nouns and actions. |
| F-10 | CRITICAL | S-10 | Generic stock hero art: 880×300 SVG "Abstract gradient rocket illustration", 4 gradients. | `section.hero svg` | Remove art; show a real sample recipe card. |
| F-11 | CRITICAL | S-11 | Default Tailwind palette: 10 default hex values (#6366f1, #8b5cf6, #667eea, #764ba2, #2563eb, #0f172a, #64748b, #94a3b8, #e2e8f0, #f8fafc). | page CSS | Warm paper palette with one brick-red accent. |
| F-12 | CRITICAL | S-12 | Pill badge eyebrow: `span.badge` 249×38 "✨ New: AI-powered recipe magic" above the H1; 10 capsules in total. | `span.badge` | Plain uppercase kicker with a top rule, no capsule. |
| F-13 | CRITICAL | A-001 | Contrast: 27 of 63 text nodes fail at both widths. Lowest 1:1 (logo); body lowest 1.74:1 (nav CTA); stat labels 2.45:1; muted text 2.56:1; hero subcopy 2.93:1; ghost button 2.97:1; badge 2.89:1; CTA band copy 2.80:1; primary buttons 4.47:1. | `a.logo`, `a.nav-cta`, `p`, `span` | Use contrast-checked tokens, all text at least 4.5:1. |
| F-14 | CRITICAL | A-002 | Sideways scroll at 360px: scrollWidth 904 vs 360. The hero SVG is 880px wide and two rows keep `min-width: 780px`. | `section.hero svg`, `div.stats`, `div.how-steps` | Remove fixed widths; stack in one column at 360px. |
| F-15 | CRITICAL | A-006 | No `main` landmark: header 1, nav 1, main 0, footer 1. | `before/index.html` | Wrap the page sections in `<main>`. |
| F-16 | CRITICAL | A-008 | No states: no empty, error, success or disabled state; no form or dynamic part exists. | whole page | Add the box form with empty, error, success, disabled and field states. |
| F-17 | CRITICAL | Console | Console error at both widths: `js/app.js` fails with net::ERR_FILE_NOT_FOUND (failed request + console error). | `<script src="js/app.js">` | Remove the broken script tag or ship the file. |
| F-18 | CRITICAL | C-001 | First viewport shows an abstract rocket and a filler promise instead of the product's real content. | `section.hero` | Lead with the real sample recipe card and a concrete headline. |
| F-19 | CRITICAL | C-002, C-003, C-004 | Core principles violated: gradient hero and glass panels (C-002), all-centered text (C-003), single family (C-004). | `section.hero`, `div.glass-panel`, page CSS | Rebuild from the constitution: paper palette, left-aligned copy, two families. |
| F-20 | HIGH | A-003 | Tap targets under 44×44: 14 of 15 fail at 360px (smallest 58×27.5; nav links 27.5px tall, buttons 43px, footer links 43px); 15 of 15 fail at 1440px (smallest 46×23.5). | nav, buttons, footer links | Set a 44px minimum height and padding on every control. |
| F-21 | HIGH | A-005 | No focus indicator design: browser default is auto 1px rgb(16,16,16), offset 1px (below the 2px floor; a 1px dark ring on indigo fills is under 3:1). | links and buttons | Add a 3px `--color-focus` outline with 3px offset on `:focus-visible`. |
| F-22 | HIGH | A-004 | 200% zoom at 1440px: scrollWidth 1808, 7 text elements off-screen (right edge up to 1574). | stat cards, cards, steps | Fluid single-column layout below 900px; no fixed pixel widths. |

Counts: **CRITICAL 19 | HIGH 3 | MEDIUM 0 | LOW 0** → FAIL.

## 6. What works (keep)

- `lang="en"`, a descriptive title, one h1 and an ordered heading outline (one h1, five h2, seven h3).
- Every link has a readable name (0 unnamed controls).
- No horizontal scroll at 1440px (1440 vs 1440).
- The SVG has an accessible name ("Abstract gradient rocket illustration"), wrong art but labelled.

## 7. Next action

- Do not patch this page. Run the flow: ratify the constitution, write `design.md`, clarify, write `direction.md` + `tokens.css`, then `tasks.md`, `checklist.md`, implement from tokens, and review again.
- The result of that run is in `designs/001-potluck-landing/` (design files) and `after/` (build); its review is `designs/001-potluck-landing/review.md` (PASS, 0 critical, 0 high).
