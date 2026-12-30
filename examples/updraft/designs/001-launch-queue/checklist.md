# Checklist: Updraft launch queue

> Design folder: designs/001-launch-queue | Owner checklist | Date: 2026-12-29
> Answer every item **Yes** or **No** (write **n/a** only for an app item on a landing page). An "n/a", "No" or "Unclear" must be fixed or explained before `implement`.
> Every item traces to requirement IDs (VR/CP/IX/ST) or constitution rules (C/B/A/S).

## 1. First impression

- [x] CL-01 Can a stranger tell what this product does within 3 seconds of seeing the first screen? — Yes — Traces: [VR-002, VR-003, CP-005, ST-001]
- [x] CL-02 Can you repeat the screen's one idea in one sentence after seeing it once? — Yes — Traces: [B-001, CP-005]
- [x] CL-03 Does the first screen show the product doing its job (a real UI, demo or product output), not only words? — Yes — Traces: [B-002, S-15, VR-002, VR-003, IX-015]
- [x] CL-04 Does the first screen show real content, not abstract or stock art? — Yes — Traces: [CP-005, CP-006, VR-004, S-10]

## 2. Main action

- [x] CL-05 Is one action obviously the main action, and can the P1 part ship alone and still make sense? — Yes — Traces: [IX-015, CP-005, VR-003, VR-001]
- [x] CL-06 Does the main action say what happens next (no vague "Get started" or "Learn more")? — Yes — Traces: [CP-005, B-005, IX-015]

## 3. Content and tone

- [x] CL-07 Is every sentence real copy about this product, with no lorem ipsum and no filler? — Yes — Traces: [CP-001, CP-002, CP-003, CP-004, CP-005, CP-006, CP-007, CP-008, CP-009, CP-010, B-005, S-09]
- [x] CL-08 Does the copy name the person it is for and the problem it solves? — Yes — Traces: [CP-003, CP-004, CP-006, CP-009]
- [x] CL-09 Is the tone consistent with the feeling in design.md? — Yes — Traces: [CP-005, CP-006, VR-005]
- [x] CL-10 Does every headline name one concrete thing, and are all prices, limits and claims true, computed or clearly marked as sample content? — Yes — Traces: [CP-003, CP-005, CP-007, B-005]

## 4. References and copy

- [x] CL-11 Are at least two real, named references listed, each with a working URL or exact product and a specific borrowed trait (layout, type, color or motion)? — Yes — Traces: [B-004, VR-001, VR-002, VR-003]
- [x] CL-12 Does each reference say why it fits this product, and can you see the borrowed trait on the screen? — Yes — Traces: [B-004, VR-001, VR-002, VR-003, VR-009]
- [x] CL-13 Does every button, tab and menu label say what really happens when used, with no placeholder names ("Acme", "John Doe") or invented numbers anywhere? — Yes — Traces: [B-005, S-03, CP-001, CP-002, CP-004, CP-005, CP-007]

## 5. Slop scan

- [x] CL-14 Is the screen free of the first slop family: gradient hero, three icon cards, fake stats, emoji headings, glass panels, single default font, gradient wordmark, stock hero art? — Yes — Traces: [S-01..S-12]
- [x] CL-15 Is the screen free of the second slop family: cream + terracotta palette, oversized serif hero with no anchor, product never shown working, words-and-rules-only, 1-2-3 "how it works" proof, two pricing cards? — Yes — Traces: [S-13..S-18]
- [x] CL-16 Is the screen free of the third slop family: fake browser/window chrome, rows of big stat cards, dead controls, lists or forms with no states, marketing chrome inside an app, a static mock? — Yes — Traces: [S-19..S-24]
- [x] CL-17 Does the palette look chosen for this product, not the framework or "tasteful" template default? — Yes — Traces: [S-11, S-13, VR-003]

## 6. Phone and accessibility

- [x] CL-18 Would this survive a real phone at 360px wide: no sideways scroll, readable text, working layout? — Yes — Traces: [A-002, VR-011, IX-015]
- [x] CL-19 Is every button, link and field easy to hit with a thumb (at least 44x44px)? — Yes — Traces: [A-003, VR-007, IX-001, IX-002, IX-003, IX-004]
- [x] CL-20 Is text contrast readable everywhere, including muted, placeholder and error text? — Yes — Traces: [A-001, VR-007, CP-004, CP-007]
- [x] CL-21 Can you still read everything at 200% zoom without clipped words? — Yes — Traces: [A-004, VR-011]
- [x] CL-22 Can you use the screen with only a keyboard, with a visible focus ring? — Yes — Traces: [A-005, IX-004, IX-020]

## 7. States and trust

- [x] CL-23 Does every empty state teach a new person what to do first? — Yes — Traces: [ST-001, ST-002, ST-003, ST-004, A-008, S-22]
- [x] CL-24 Does every error state say what went wrong and how to fix it, and does every form show a busy state and a success outcome? — Yes — Traces: [ST-006, ST-007, ST-008, ST-009, ST-010, ST-011, S-22]
- [x] CL-25 Does every visible control do what its label says, and does the chrome fit the app type (real desktop title bar and menu bar; phone bottom tab bar; no fake browser bar or website left rail)? — Yes — Traces: [S-19, S-21, S-23, S-24, IX-001, IX-002, IX-003, IX-004, IX-005, IX-006, IX-007, IX-008, IX-009, IX-010, IX-011, IX-012, IX-013, IX-014, IX-015, IX-016, IX-017, ST-012, ST-013, ST-014, ST-015, ST-016]

## Owner verdict

- Reviewed by / date: Teck / 2026-12-29
- Any "No", "n/a" or "Unclear" items and what was decided: None. ST-017 (board list error n/a: in-memory board, no request can fail) and ST-018 (first-load loading n/a: sample board renders immediately) are documented in design.md and review.md.
- Cleared for implementation: yes
