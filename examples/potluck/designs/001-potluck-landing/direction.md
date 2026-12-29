# Direction: Potluck landing page

> Design folder: designs/001-potluck-landing | Status: PASS | Date: 2026-12-29 | Round 2 rewrite
> Inputs: design.md, constitution.md (v2.0.0), reference screenshots. Output: this file + `tokens.css`.
> The app must take every color, font, size, space, radius, shadow and duration from `tokens.css`. No raw hex or px font sizes in `after/styles.css`.

## 1. The one idea (B-001)

**The page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.**

Every screen repeats it: the hero is the card pair, the cook band turns the typed copy into a phone, the box band draws the recipe box that holds cards, and the price band closes with one sentence on ink.

## 2. Palette, chosen for this product

| Role | Token | Value | Why |
|------|-------|-------|-----|
| Page | `--color-bg` | `#F2F5FC` | Cool paper blue-white (hue 222°, 63% saturation), not cream. |
| Surface | `--color-surface` | `#FCFDFF` | Index-card white. |
| Hero band | `--color-cobalt` | `#1B3FA0` | Cobalt table the cards sit on; hue 224°. |
| Deep band | `--color-cobalt-deep` | `#10265F` | Hard card shadows and the footer. |
| Ink | `--color-ink` | `#101A33` | Text, outlines, price band. |
| Soft ink | `--color-ink-soft` | `#1F2A57` | Handwritten scan text. |
| Muted ink | `--color-ink-muted` | `#4B5675` | Meta, hints, placeholder. |
| On cobalt | `--color-on-cobalt` | `#FFFFFF` | Text on dark bands. |
| Soft on cobalt | `--color-on-cobalt-soft` | `#DCE5FF` | Lede, captions, notes on dark bands. |
| Rule / line | `--color-rule` / `--color-line` | `#B9C7EE` / `#A9B8E0` | List rules, tracks; disabled borders and input hover lines. |
| Action | `--color-yellow` | `#FFD23F` | Butter yellow: buttons, fix chip, cook band, spoon. |
| Action hover / active | `--color-yellow-hover` / `--color-yellow-active` | `#F4C01F` / `#D9A70F` | Hover and pressed yellow. |
| Mark | `--color-red` | `#C42135` | Crimson index-card rule, top rules, error text. Not a warm rust accent. |
| Success | `--color-success` | `#1B6B45` | Fixed status, done marks, success line. |
| Disabled | `--color-disabled` | `#DDE2EF` | Disabled button fill. |
| Tape / stain | `--color-tape` / `--color-stain` | `#FFE9A8` / `rgba(27, 63, 160, 0.16)` | Tape strip and the round blue stain on the scan card. |
| Focus / inverse focus | `--color-focus` / `--color-focus-inverse` | `#1B3FA0` / `#FFD23F` | 3px outline on light / dark bands. |

Measured WCAG 2.1 ratios in the built page (Chromium, 1440px): lowest text pair is `#C42135` on `#FCFDFF` at **5.71:1** (`#fix-status`, 12px 500). 73 text nodes checked, 0 failures, plus 1 placeholder at 7.15:1. Other pairs: ink/surface 16.95, white/cobalt 9.27, yellow/cobalt 6.42, yellow/ink 11.94, cobalt/bg 8.49, muted/bg 6.66, muted/surface 7.15, red/bg 5.32, success/surface 6.38, white/success 6.49, yellow-hover/ink 10.19, yellow-active/ink 7.79, yellow-active/cobalt-deep 6.48, on-cobalt-soft/cobalt 7.37, on-cobalt-soft/ink 13.71, on-cobalt-soft/cobalt-deep 11.40, ink-soft/surface 13.51, cobalt/surface 9.11, white/ink 17.25, white/cobalt-deep 14.34, ink/yellow 11.94, yellow/cobalt-deep 9.93, cobalt/yellow 6.42, disabled border `#A9B8E0` on surface 2.04 (non-text border), cobalt/rule 5.50 (non-text).

HSL checks used by `verify.mjs`: page `#F2F5FC` is hue 222°, 63% saturation, 97% lightness (not cream: cream fails when hue 20–60 and saturation 20–75%); cobalt `#1B3FA0` is hue 224°; yellow `#FFD23F` is hue 46°; red `#C42135` is hue 353°, 71% saturation, 45% lightness (not rust/terracotta: hue 10–35).

## 3. Type

| Role | Token | Family | Weight | Size | Use |
|------|-------|--------|--------|------|-----|
| Display | `--font-display` | Anton | 400 | h1 40px → 68px at 900px+, h2 30px → 48px, card/phone titles 24px, wordmark 24px | Headings and wordmark. Not a serif. |
| Body | `--font-body` | Space Grotesk | 400 / 600 | 17px base, lede 18px, small 14px, label 14px | Paragraphs, lists, controls, buttons, hints. |
| Scan | `--font-scan` | Caveat | 700 | 40px title, 24px list, note and from-line | Only inside the scanned card. |
| Label | `--font-label` | IBM Plex Mono | 500 | 12px, uppercase, tracking 0.08em | Kickers, card tabs, chip tag, progress, phone bar, step numbers. |

Scale: 12 / 14 / 17 / 18 / 24 / 30 / 40 / 48 / 68 px. No Inter, no serif, no editorial display face. Line heights: 1.0 display, 1.2 snug, 1.5 normal, 1.6 body. Tracking wide 0.08em for labels. Fonts are self-hosted in `after/fonts/` (Anton 400, Space Grotesk 400/600, Caveat 700, IBM Plex Mono 500); license in `FONTS.md`.

## 4. Layout and rhythm

- Container max 72rem (1152px), gutter `clamp(1.25rem, 4vw, 3rem)`, measure 34rem, tap minimum 2.75rem (44px), focus offset 3px.
- Spacing on a 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 88px.
- Radii: 6px controls, 10px empty state, 16px cards and panel, 34px phone frame.
- Borders: 1px rules, 2px outlines, 3px red index rules. Shadows are hard offsets, no blur: card 8px cobalt-deep, pop 6px yellow, panel 8px cobalt, button 3px ink, chip 4px ink, phone 10px cobalt.
- Grid: one column under 900px; hero 0.88fr/1.12fr, cook 1fr/0.8fr, box 0.9fr/1.1fr, price 1.2fr/0.8fr, footer 1fr/auto. Form row goes one line at 640px+.
- Alignment: every heading, paragraph and list item is left-aligned (39 of 39 nodes measured start-aligned, 0 centered).
- Motion: entrance 420ms ease-out (typed card +80ms), stamp 240ms `cubic-bezier(0.34, 1.56, 0.64, 1)`, hover/press 140ms; reduced motion removes all transitions and animations.

## 5. References (from design.md)

| # | Site | What was taken |
|---|------|----------------|
| 1 | https://www.papier.com | Physical paper objects: card edges, tape, printed rules. |
| 2 | https://teenage.engineering | Product UI large and upfront, hard offset blocks, mono labels. |
| 3 | https://www.kingarthurbaking.com | Index-card recipe layout: red rules, ingredient list, handwritten margin notes. |

Not copied: no reference's colors, fonts, copy or screenshots are reused. The self-made SVG illustration is original.

## 6. Token map

75 tokens in `tokens.css`: 21 colors, 4 font families, 9 type sizes, 4 line heights, 1 tracking, 4 weights, 9 spaces, 4 radii, 3 borders, 6 shadows, 4 durations, 2 easings, 5 layout (`--container-max`, `--gutter`, `--measure`, `--tap-min`, `--focus-offset`). All 75 are used in `after/styles.css`; 0 unused, 0 undefined, 0 raw hex, 0 raw px font sizes.

## 7. Gate table: the 33-rule review gate

Each rule is checked on the built page; evidence is in `review.md` and `analyze-report.md`.

| Rule | Name | Result |
|------|------|--------|
| S-01 | Purple or blue gradient hero | Pass: no gradient background anywhere; hero is flat cobalt. |
| S-02 | Three identical icon cards | Pass: no icon-card row. |
| S-03 | Fake stats or vanity metrics | Pass: no stat blocks or counts. |
| S-04 | Emoji in headings | Pass: no emoji in any text. |
| S-05 | Glassmorphism or blur panels | Pass: no backdrop-filter or blur. |
| S-06 | One default font everywhere | Pass: four families with four roles. |
| S-07 | Gradient text wordmark | Pass: wordmark is solid white with a yellow spoon mark. |
| S-08 | Stock abstract hero art | Pass: hero shows the working scan/type card pair; the only illustration is a self-made SVG in the box band. |
| S-09 | Filler headings and vague promises | Pass: zero filler phrases; copy names cards, scans and taps. |
| S-10 | Checkmark feature list as the main content | Pass: no checkmark list; features are shown as working UI. |
| S-11 | Default framework look | Pass: colors, hard shadows and rotated cards are specific to the index-card workbench. |
| S-12 | Centered hero with two buttons and a screenshot | Pass: hero is left-aligned copy plus the scan/type cards; no screenshot. |
| S-13 | Cream/beige page with rust/terracotta accent | Pass: page `#F2F5FC` is hue 222°, 63% saturation; accent red `#C42135` is hue 353°. No warm cream+rust pair. |
| S-14 | Oversized editorial serif hero with no visual anchor | Pass: hero headings are Anton (sans), 68px at 1440, and the first viewport holds 7 controls and 2 product cards; 0 serif hero text. |
| S-15 | Product landing page that never shows the product working | Pass: hero shows the working scan/typed pair and fix chip; cook band shows a phone with working steps; box band has a working form (controlsInMain 7, first viewport 1 at 1440). |
| S-16 | Page whose whole look is words and rules | Pass: visual mix: 1 illustration (SVG, 336×224 at 1440, 320×213 at 360), 0 texture images, 3 keyframes and 3 animated elements at 1440. |
| S-17 | Numbered 1-2-3 "how it works" as the main proof | Pass: 0 numbered-proof sections (min-height 80px); no step-list section. The four cook steps are a working cook-mode UI, inside the phone, not a proof list. |
| S-18 | Two pricing cards side by side | Pass: 0 side-by-side pricing cards; price is one statement with one button in an ink band. |
| B-001 | Named idea sentence | Pass: section 1 above; repeated in `review.md` and hero headline. |
| B-002 | "What is the one thing you remember?" | Pass: the yellow fix chip on the typed card beside the stained scan; answered in `review.md`. |
| B-003 | "Where does the page show the product doing its job?" | Pass: hero `figure#try` (scan/typed pair, fix chip), `#cook` phone (4 tappable steps), `#box` form (empty/error/success/disabled). |

## 8. Direction approval

- [x] One named idea in one sentence (B-001)
- [x] Palette chosen for this product, with contrast ratios
- [x] Type roles with families, weights and sizes
- [x] References listed with what was taken
- [x] Gate table checked against the expanded 33-rule list
- Cleared for `tasks`: yes (owner, 2026-12-29)
