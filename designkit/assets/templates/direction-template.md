# Direction: {{TITLE}}

> Design folder: designs/{{DESIGN_ID}}-{{SLUG}} | Design: design.md | Tokens: tokens.css | Status: draft | Date: {{DATE}}
> Surface: landing page / web app screen / desktop app window / mobile app screen (from design.md)
> Constitution checked: vX.Y.Z (rules from `.designkit/memory/constitution.md`)
> Every choice here is concrete and exists as a token in `tokens.css`. No adjectives without a value.

## 1. Direction summary

**Named idea (B-001):** The page that ...

<!-- One sentence a stranger could repeat: "The page that ..." for a landing page, or "The app that ..." /
     "The screen that ..." for an app screen. It names ONE thing a person can see on the screen (a visual, a working
     control, a layout), never a feeling. "Clean", "warm", "modern" or "editorial" is not an idea.
     `review` quotes this sentence and fails if the screen is not built around it. -->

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
- Type scale (app screens: workspace body 13-16px, workspace headings 18-28px, h1 40px or less):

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

## 8. App chrome and working controls

<!-- Landing page: write "n/a: landing page" and skip to section 9.
     App screens: name the app type and fill every row. Each row is: control or chrome element -> label -> what it
     changes -> selector. Every visible button, tab, toggle, menu item and field must appear, or it does not get built. -->

- App type:
- Chrome (S-19, S-23):
- Density targets (S-23): workspace body `px`, workspace headings `px`, h1 `px`, rows `px`.
- Real task and first-viewport control (S-24):
- Working controls (S-21): table of control selector -> label -> visible result.

## 9. Layout by section

<!-- One block per section from design.md, in the same order and with the same priority.
     Desktop and phone layout for each. Text wireframes are fine. -->

### 1. <Section name> (P1)

- Desktop (>= 900px):
- Phone (360px):
- Ties to: sections / VR-### / CP-### / ST-### / IX-###

## 10. Components and states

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

## 11. Phone behavior (360px)

<!-- Section by section: what stacks, wraps, hides (with reason), spacing tokens and tap target sizes. -->

## 12. References (B-004)

<!-- At least TWO named real references. Every row needs a borrowed trait (layout / type / color / motion), a fit reason,
     and the token, layout block or component where the trait lands on this screen. A reference that is not used is drift. -->

| # | Reference (name + URL or exact product) | Borrowed trait (layout / type / color / motion) | Why it fits this product | Where it shows (token / layout / selector) |
|---|------------------------------------------|--------------------------------------------------|--------------------------|--------------------------------------------|
| 1 |  |  |  |  |
| 2 |  |  |  |  |

## 13. Constitution check gate

<!-- List EVERY rule ID from the constitution (C-, B-001 to B-005, A-, S-01 to S-24 and any S-25+). Pass or Fail with evidence.
     Any Fail MUST appear in the Violations table with a justification and a fix.
     Do not move on with an unexplained Fail. -->

| Rule | Requirement (short) | Result | Evidence |
|------|---------------------|--------|----------|
| C-001 |  | Pass |  |
| B-001 | Named idea sentence | Pass |  |
| B-002 | Product does its job on screen | Pass |  |
| B-003 | Review can answer both bar questions with evidence | Pass |  |
| B-004 | Two or more named real references with borrowed trait and fit reason | Pass |  |
| B-005 | Copy pass: real words, labels match actions, no invented numbers | Pass |  |
| A-001 |  | Pass |  |
| S-01 |  | Pass |  |
| S-13 |  | Pass |  |
| S-18 |  | Pass |  |
| S-19 |  | Pass |  |
| S-24 |  | Pass |  |

### Violations

<!-- None: write "None." Every row needs the owner's written approval. -->

| Rule | Why it fails | Why it is unavoidable | Alternative rejected | Fix or approved justification |
|------|--------------|-----------------------|----------------------|------------------------------|

## 14. Token map

<!-- Every token in tokens.css -> where it is used. Every value above -> its token. -->

| Token | Used by |
|-------|---------|
|  |  |
