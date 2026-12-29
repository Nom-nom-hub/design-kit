# Direction: {{TITLE}}

> Design folder: designs/{{DESIGN_ID}}-{{SLUG}} | Design: design.md | Tokens: tokens.css | Status: draft | Date: {{DATE}}
> Constitution checked: vX.Y.Z (rules from `.designkit/memory/constitution.md`)
> Every choice here is concrete and exists as a token in `tokens.css`. No adjectives without a value.

## 1. Direction summary

**Named idea (B-001):** The page that ...

<!-- One sentence a stranger could repeat. It names ONE thing a person can see on the screen (a visual, a working
     control, a layout), never a feeling. "Clean", "warm", "modern" or "editorial" is not an idea.
     `review` quotes this sentence and fails if the page is not built around it. -->

<!-- 2 to 3 sentences. Every claim points at a token or a measured value below. -->

## 2. Color

<!-- Exact hex values only. State what each color is for and the measured contrast of each text pair. -->

| Token | Value | Used for | Contrast notes |
|-------|-------|----------|----------------|
| --color-bg | # |  |  |
| --color-text | # |  |  |
| --color-accent | # |  |  |

## 3. Type

- Display family: `<family>`, fallbacks: `<...>`, source: `<self-hosted file or system stack>`, weights: `<...>`
- Body family: `<family>`, fallbacks: `<...>`, source: `<...>`, weights: `<...>`
- Type scale:

| Token | Size | Line height | Tracking | Weight | Used for |
|-------|------|-------------|----------|--------|----------|
| --text-base | 17px | 1.5 | 0 | 400 | body text |

## 4. Spacing

| Token | Value | Used for |
|-------|-------|----------|
| --space-1 | 4px |  |

## 5. Radii, borders, shadows

| Token | Value | Used for |
|-------|-------|----------|
| --radius-sm |  |  |
| --border-hair |  |  |
| --shadow-md |  |  |

## 6. Motion

| Token | Value | Used for |
|-------|-------|----------|
| --duration-fast |  |  |
| --ease-out |  |  |

- Reduced motion (`prefers-reduced-motion: reduce`): exact rule here.

## 7. Grid and breakpoints

- Container: max width and gutter values.
- Breakpoints (px): 360 (min phone), 640, 900, 1200, 1440 (wide check). State what changes at each.
- Columns and alignment rules.

## 8. Layout by section

<!-- One block per section from design.md, in the same order and with the same priority.
     Desktop and phone layout for each. Text wireframes are fine. -->

### 1. <Section name> (P1)

- Desktop (>= 900px):
- Phone (360px):
- Ties to: sections / VR-### / CP-### / ST-### / IX-###

## 9. Components and states

<!-- One block per component. States: default, hover, focus-visible, active, disabled, empty, loading, error.
     Write "n/a: reason" only when a state cannot exist. Focus-visible always exists. -->

### Button (primary)

| State | Background | Text | Border | Shadow | Transform |
|-------|------------|------|--------|--------|-----------|
| default | var(--color-accent) | var(--color-accent-ink) |  |  |  |
| hover |  |  |  |  |  |
| focus-visible |  |  |  |  |  |
| active |  |  |  |  |  |
| disabled |  |  |  |  |  |
| loading |  |  |  |  |  |
| empty / error |  |  |  |  |  |

### Component: <name>

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default |  |  |  |  |  |
| hover |  |  |  |  |  |
| focus-visible |  |  |  |  |  |
| active |  |  |  |  |  |
| disabled |  |  |  |  |  |
| empty |  |  |  |  |  |
| loading |  |  |  |  |  |
| error |  |  |  |  |  |

## 10. Phone behavior (360px)

<!-- Section by section: what stacks, wraps, hides (with reason), spacing tokens and tap target sizes. -->

## 11. Constitution check gate

<!-- List EVERY rule ID from the constitution (C-, B-, A-, S-01 to S-18 and any S-19+). Pass or Fail with evidence.
     Any Fail MUST appear in the Violations table with a justification and a fix.
     Do not move on with an unexplained Fail. -->

| Rule | Requirement (short) | Result | Evidence |
|------|---------------------|--------|----------|
| C-001 |  | Pass |  |
| B-001 | Named idea sentence | Pass |  |
| B-002 | Product does its job on screen | Pass |  |
| B-003 | Review can answer both bar questions with evidence | Pass |  |
| A-001 |  | Pass |  |
| S-01 |  | Pass |  |
| S-13 |  | Pass |  |
| S-18 |  | Pass |  |

### Violations

<!-- None: write "None." Every row needs the owner's written approval. -->

| Rule | Why it fails | Why it is unavoidable | Alternative rejected | Fix or approved justification |
|------|--------------|-----------------------|----------------------|------------------------------|

## 12. Token map

<!-- Every token in tokens.css -> where it is used. Every value above -> its token. -->

| Token | Used by |
|-------|---------|
|  |  |
