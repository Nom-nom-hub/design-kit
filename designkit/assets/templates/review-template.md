# Review: {{TITLE}}

> Design folder: designs/{{DESIGN_ID}}-{{SLUG}} | Verdict: PASS or FAIL | Date: {{DATE}}
> Constitution: vX.Y.Z | Viewports: 360px, 1440px | Screenshots: review-360.png, review-1440.png
> Rule: FAIL if any CRITICAL or HIGH finding exists. Fix, then re-review until PASS.

## 1. Verdict

**PASS** or **FAIL**: one line with the counts (N critical, N high, N medium, N low).

## 2. The bar to clear (constitution section 5)

<!-- Quote the named idea from direction.md. Answer BOTH questions in plain sentences a stranger can check.
     Name the element, state or selector on the running page. The second answer must point at a rendered UI,
     demo or product output doing the product's main job.
     Empty, vague, a restatement of the brief, or a mood word alone ("clean", "warm", "modern", "editorial",
     "minimal", "bold", "beautiful", "sleek", "polished", "elegant", "tasteful", "premium", "cozy", "refined",
     "calm") = CRITICAL FAIL (B-003). Missing named idea = CRITICAL FAIL (B-001). No product doing its job = B-002, S-15. -->

Named idea from `direction.md` (B-001):

| Question | Answer (specific, with selector or measured evidence) | Result |
|----------|------------------------------------------------------|--------|
| What is the one thing you remember? |  | Pass / FAIL |
| Where does the page show the product doing its job? |  | Pass / FAIL |

## 3. Measured checks

<!-- Real values from the running page in a real browser. No estimates. -->

| Check | Target | 360px | 1440px | Result |
|-------|--------|-------|--------|--------|
| Horizontal overflow (scrollWidth vs viewport) | none |  |  |  |
| Text contrast (lowest ratio) | >= 4.5:1 |  |  |  |
| Tap targets under 44x44px | 0 |  |  |  |
| 200% zoom: sideways scroll / clipped text | none |  |  |  |
| Console errors | 0 |  |  |  |
| Empty state shown | yes |  |  |  |
| Error state shown | yes |  |  |  |
| Images / drawn illustrations / product UI on screen | product visible |  |  |  |
| Motion and reduced motion | on, off under reduce |  |  |  |

## 4. Slop list (constitution section 4)

<!-- Cite every rule S-01 to S-18 (plus any extra S-19+) from the constitution. PASS or FAIL plus evidence from the running page. -->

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
