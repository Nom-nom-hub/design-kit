# Review: {{TITLE}}

> Design folder: designs/{{DESIGN_ID}}-{{SLUG}} | Verdict: PASS or FAIL | Date: {{DATE}}
> Constitution: vX.Y.Z | Surface: landing page / web app screen / desktop app window / mobile app screen
> Viewports: 360px, 1440px | Screenshots: review-360.png, review-1440.png
> Rule: FAIL if any CRITICAL or HIGH finding exists. Fix, then re-review until PASS.

## 1. Verdict

**PASS** or **FAIL**: one line with the counts (N critical, N high, N medium, N low).

## 2. The bar to clear (constitution section 5)

<!-- Quote the named idea from direction.md. Answer BOTH questions in plain sentences a stranger can check.
     Name the element, state or selector on the running screen. The second answer must point at a rendered UI,
     demo or product output doing the product's main job (on an app screen: the working app itself).
     Empty, vague, a restatement of the brief, or a mood word alone ("clean", "warm", "modern", "editorial",
     "minimal", "bold", "beautiful", "sleek", "polished", "elegant", "tasteful", "premium", "cozy", "refined",
     "calm") = CRITICAL FAIL (B-003). Missing named idea = CRITICAL FAIL (B-001). No product doing its job = B-002, S-15. -->

Named idea from `direction.md` (B-001):

| Question | Answer (specific, with selector or measured evidence) | Result |
|----------|------------------------------------------------------|--------|
| What is the one thing you remember? |  | Pass / FAIL |
| Where does the page show the product doing its job? |  | Pass / FAIL |

### References (B-004)

<!-- One row per reference from direction.md section 5. A generic or unnamed reference, a missing borrowed trait
     or a missing fit reason is CRITICAL FAIL. Name where the borrowed trait shows on the running screen. -->

| # | Reference (name + URL or exact product) | Borrowed trait | Why it fits | Where it shows on screen | Result |
|---|------------------------------------------|----------------|-------------|--------------------------|--------|
| 1 |  |  |  |  | Pass / FAIL |
| 2 |  |  |  |  | Pass / FAIL |

### Copy pass (B-005)

<!-- Read every visible string and every control label. Use each control and compare its label with the real result.
     Copy finding = FAIL: CRITICAL for filler, a label that does not match the action, or an invented number;
     HIGH for a vague label. -->

| Check | Evidence (quote the string and selector) | Result |
|-------|-------------------------------------------|--------|
| No lorem ipsum, filler, "coming soon" or placeholder names |  | Pass / FAIL |
| Every button, tab and menu label names what really happens |  | Pass / FAIL |
| Every headline names one concrete thing |  | Pass / FAIL |
| Every number, price, count and claim is true, computed, or marked sample |  | Pass / FAIL |

## 3. Measured checks

<!-- Real values from the running screen in a real browser. No estimates. -->

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none |  |  |  |
| Text contrast (lowest ratio) | >= 4.5:1 |  |  |  |
| Tap targets under 44x44px | 0 |  |  |  |
| 200% zoom: sideways scroll / clipped text | none |  |  |  |
| Console errors | 0 |  |  |  |
| Dead controls (used every control once) | 0 |  |  |  |
| Empty state shown | yes |  |  |  |
| Loading state shown | yes / n/a: reason |  |  |  |
| Error state shown | yes |  |  |  |
| Disabled state shown | yes / n/a: reason |  |  |  |
| Success state shown | yes / n/a: reason |  |  |  |
| Images / drawn illustrations / product UI on screen | product visible |  |  |  |
| Motion and reduced motion | on, off under reduce |  |  |  |

### App screen checks (app screens only; landing page: "n/a: landing page")

| Check | Target | Measured / evidence | Result |
|-------|--------|---------------------|--------|
| App type and chrome (`S-19`, `S-23`) | chrome fits type; real title bar + window controls + menu bar on desktop; bottom tab bar on mobile; no fake chrome |  |  |
| Density (`S-23`) | body 13-16px, workspace headings 18-28px, h1 <= 40px, desktop rows 32-48px |  |  |
| First-viewport working control (`S-24`) | before -> after with selector |  |  |
| Lists, tables and forms states (`S-22`) | each list/table/form reaches empty, loading, error, disabled, success or n/a: reason |  |  |
| Stat-card rows (`S-20`) | 0 |  |  |
| Control click-through (`S-21`) | control -> label -> visible result |  |  |

## 4. Slop list (constitution section 4)

<!-- Cite every rule S-01 to S-24 (plus any extra S-25+) from the constitution. PASS or FAIL plus evidence from the running screen. -->

| Rule | What it catches | Result | Evidence |
|------|-----------------|--------|----------|
| S-01 | Purple or blue gradient hero |  |  |
| S-02 | Three icon cards in a row |  |  |
| S-03 | Fake stat cards |  |  |
| S-04 | Emoji in headings, buttons or titles |  |  |
| S-05 | Everything centered |  |  |
| S-06 | Glass blur panels |  |  |
| S-07 | Inter as the only font |  |  |
| S-08 | Gradient logo wordmark |  |  |
| S-09 | Filler copy |  |  |
| S-10 | Generic stock hero art |  |  |
| S-11 | Default Tailwind indigo/slate palette |  |  |
| S-12 | Pill badge eyebrow above the title |  |  |
| S-13 | Cream + terracotta "warm" default palette |  |  |
| S-14 | Oversized editorial serif hero with no visual anchor |  |  |
| S-15 | Product landing page that never shows the product working |  |  |
| S-16 | Entire look made of words and rules |  |  |
| S-17 | Numbered 1-2-3 "how it works" list as the main proof |  |  |
| S-18 | Two pricing cards side by side as the pricing section |  |  |
| S-19 | Fake or decorative chrome (browser bar, title bar, status bar) |  |  |
| S-20 | Rows of big stat cards as the dashboard |  |  |
| S-21 | Dead controls |  |  |
| S-22 | List, table or form without its states |  |  |
| S-23 | Marketing chrome or density inside an app screen; chrome that does not fit the app type |  |  |
| S-24 | Static app mock with no working task control |  |  |

## 5. Constitution check

<!-- Every rule ID in the constitution (C-, B-, A-, S-), Pass or Fail, with evidence. -->

| Rule | Result | Evidence |
|------|--------|----------|
|  |  |  |

## 6. Findings

<!-- Severity: CRITICAL, HIGH, MEDIUM, LOW. CRITICAL or HIGH means the verdict is FAIL. -->

| ID | Severity | Rule / Requirement | Finding | Where (selector or file) | Fix |
|----|----------|--------------------|---------|--------------------------|-----|
|  |  |  |  |  |  |

## 7. What works (keep)

-

## 8. Next action

-
