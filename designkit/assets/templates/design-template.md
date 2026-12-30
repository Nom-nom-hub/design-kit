# Design: {{TITLE}}

> Design ID: {{DESIGN_ID}} | Slug: {{SLUG}} | Status: draft | Date: {{DATE}}
> Flow: `design.md` -> `clarify` -> `direction.md` + `tokens.css` -> `tasks.md` -> `checklist.md` -> implement -> `review.md`
> This file says WHAT and WHY. No tech choices: no hex colors, no font names, no frameworks, no CSS libraries.

## 1. One-line brief

<!-- One sentence: what this page or screen is for and what it must make happen.
     Then name the surface so the right rules apply. -->

- Surface: landing page / web app screen / desktop app window / mobile app screen (keep one).
- Brief:

## 2. Who it is for

- Primary person:
- What they already know:
- What they need to understand in 10 seconds:
- Context and device (likely phone or desktop, state of mind):

## 3. The feeling, in plain words

<!-- 3 to 5 short phrases a person could point at in a screenshot.
     No "modern", "clean", "sleek", "beautiful". Describe what is seen, not the vibe word. -->

-
-

## 4. Real references (2 to 3, never invented)

<!-- B-004: at least TWO named real sites or products. Open each one before writing it.
     Name + working URL, or the exact product and platform (for example "Things 3 for Mac").
     Say what is specifically borrowed in layout, type, color or motion, and why it fits THIS product.
     "Clean and modern", "SaaS dashboards", "Apple-like", "minimal" or a bare URL with no trait does not count.
     If a reference is unresolved, write [NEEDS DIRECTION: reference for ...]. -->

| # | Reference (name + URL or exact product) | What is borrowed (layout / type / color / motion) | Why it fits this product | Do not take |
|---|------------------------------------------|---------------------------------------------------|--------------------------|-------------|
| 1 |  |  |  |  |
| 2 |  |  |  |  |

## 5. Content

<!-- Real copy, in page order (B-005). No lorem ipsum. No filler ("unlock the power of", "take it to the next level", "seamlessly").
     No placeholder names ("Acme", "John Doe", "Item 1") unless the product sells templates. No "coming soon".
     Every button, tab and control label names what happens when it is used ("Add invoice", not "Submit").
     Every headline names one concrete thing. Every number is true, computed from data, or marked as sample content.
     Every block gets a CP-### ID. -->

| CP ID | Where | Copy |
|-------|-------|------|
| CP-001 |  |  |

## 6. Sections in order

<!-- Priority: P1 = must ship and can ship alone; P2 = important, next; P3 = nice to have.
     The first screen, the product doing its job and the main action are P1. Every section lists the IDs it covers.
     App screens: the workspace top bar / window chrome / bottom tab bar is a P1 section, not a marketing header. -->

| Order | Section | Priority | Job (one line) | Requirements |
|-------|---------|----------|----------------|--------------|
| 1 |  | P1 |  |  |
| 2 |  |  |  |  |

## 7. States

<!-- For each dynamic part: default, empty, loading, error, disabled, success.
     Write "n/a: reason" only when a state cannot exist. Every state gets an ST-### ID.
     App screens: one block of rows for EVERY list, table, form and settings surface. -->

| ST ID | Part | State | What the person sees | Copy |
|-------|------|-------|----------------------|------|
| ST-001 |  | empty |  |  |
| ST-002 |  | error |  |  |

## 8. Interactions

<!-- Every action, its trigger, the label on the control, the visible result, and keyboard and touch behavior.
     Every visible button, link, tab, toggle and menu item appears here, so none is dead (S-21, S-24).
     Describe motion intent in words here; exact durations belong to direction.
     Every action gets an IX-### ID. -->

| IX ID | Control label | Action | Trigger | Visible result | Keyboard / touch |
|-------|---------------|--------|---------|----------------|------------------|
| IX-001 |  |  |  |  |  |

## 9. Requirements

<!-- Keep IDs stable. Priorities P1 to P3. Every requirement is testable by a person or a measurement. -->

### Visual (VR)

| ID | Priority | Requirement |
|----|----------|-------------|
| VR-001 | P1 |  |

### Content (CP)

| ID | Priority | Requirement |
|----|----------|-------------|
| CP-001 | P1 |  |

### Interaction (IX)

| ID | Priority | Requirement |
|----|----------|-------------|
| IX-001 | P1 |  |

### States (ST)

| ID | Priority | Requirement |
|----|----------|-------------|
| ST-001 | P1 |  |

## 10. Success checks (measurable)

<!-- Keep all five baselines and add page-specific checks with numbers.
     App screens: also keep the three app checks. -->

- [ ] Text contrast is at least 4.5:1 against its background (3:1 for text 24px+ or 19px+ bold).
- [ ] No sideways scroll at 360px wide (and at 1440px wide).
- [ ] Every tap target is at least 44x44px at 360px wide.
- [ ] Empty and error states are shown and readable.
- [ ] Text stays readable at 200% zoom; no clipped or hidden text.
- [ ] App screens: every visible control changes what its label says, and using every control once leaves none dead.
- [ ] App screens: every list, table and form reaches its empty, loading, error, blocked and success states.
- [ ] App screens: the first viewport shows the real working task; chrome fits the app type and no row of 3+ big stat cards is the main content.
-

## 11. Open taste gaps

<!-- Anything the design cannot answer: [NEEDS DIRECTION: question]. `clarify` asks about these, one at a time. -->

## 12. Out of scope

<!-- What this page or screen will NOT do in this version. -->
