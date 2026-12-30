# Checklist: Settle invoice desk

> Design folder: designs/001-invoice-desk | Owner checklist | Date: 2026-12-29 | Surface: web app screen
> Answer every item **Yes** or **No** (write **n/a** only for an app item on a landing page). An "n/a", "No" or "Unclear" must be fixed or explained before `implement`.
> Every item traces to requirement IDs (VR/CP/IX/ST) or constitution rules (C/B/A/S). Answers below were filled by the owner (Teck) on 2026-12-29 as part of the walkthrough; the agent did not answer them.

## 1. First impression

- [x] CL-01 Can a stranger tell what this product does within 3 seconds of seeing the first screen? — Yes — Traces: [CP-002, CP-004, CP-005, VR-001, C-001]
- [x] CL-02 Can you repeat the screen's one idea in one sentence after seeing it once? — Yes — Traces: [B-001]
- [x] CL-03 Does the first screen show the product doing its job (a real UI, demo or product output), not only words? — Yes — Traces: [B-002, S-15, S-24, IX-001]
- [x] CL-04 Does the first screen show real content, not abstract or stock art? — Yes — Traces: [CP-004, VR-004, C-001, S-10]

## 2. Main action

- [x] CL-05 Is one action obviously the main action, and can the P1 part ship alone and still make sense? — Yes — Traces: [CP-005, VR-005, C-003, IX-001]
- [x] CL-06 Does the main action say what happens next (no vague "Get started" or "Learn more")? — Yes — Traces: [CP-005, B-005, S-09]

## 3. Content and tone

- [x] CL-07 Is every sentence real copy about this product, with no lorem ipsum and no filler? — Yes — Traces: [CP-001, CP-002, CP-003, CP-006, CP-007, B-005, S-09]
- [x] CL-08 Does the copy name the person it is for and the problem it solves? — Yes — Traces: [CP-001, CP-002, CP-006, CP-007]
- [x] CL-09 Is the tone consistent with the feeling in design.md? — Yes — Traces: [CP-006, CP-010, CP-011, VR-002]
- [x] CL-10 Does every headline name one concrete thing, and are all prices, limits and claims true, computed or clearly marked as sample content? — Yes — Traces: [CP-001, CP-002, CP-006, CP-007, CP-012, B-005, VR-009]

## 4. References and copy

- [x] CL-11 Are at least two real, named references listed, each with a working URL or exact product and a specific borrowed trait (layout, type, color or motion)? — Yes — Traces: [B-004, design.md section 4]
- [x] CL-12 Does each reference say why it fits this product, and can you see the borrowed trait on the screen? — Yes — Traces: [B-004, VR-003, VR-002]
- [x] CL-13 Does every button, tab and menu label say what really happens when used, with no placeholder names ("Acme", "John Doe") or invented numbers anywhere? — Yes — Traces: [CP-005, CP-008, CP-009, CP-011, B-005, S-03]

## 5. Slop scan

- [x] CL-14 Is the screen free of the first slop family: gradient hero, three icon cards, fake stats, emoji headings, glass panels, single default font, gradient wordmark, stock hero art? — Yes — Traces: [S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12]
- [x] CL-15 Is the screen free of the second slop family: cream + terracotta palette, oversized serif hero with no anchor, product never shown working, words-and-rules-only, 1-2-3 "how it works" proof, two pricing cards? — Yes — Traces: [S-13, S-14, S-15, S-16, S-17, S-18]
- [x] CL-16 Is the screen free of the third slop family: fake browser/window chrome, rows of big stat cards, dead controls, lists or forms with no states, marketing chrome inside an app, a static mock? — Yes — Traces: [S-19, S-20, S-21, S-22, S-23, S-24]
- [x] CL-17 Does the palette look chosen for this product, not the framework or "tasteful" template default? — Yes — Traces: [VR-002, C-002, S-11, S-13]

## 6. Phone and accessibility

- [x] CL-18 Would this survive a real phone at 360px wide: no sideways scroll, readable text, working layout? — Yes — Traces: [VR-007, A-002]
- [x] CL-19 Is every button, link and field easy to hit with a thumb (at least 44x44px)? — Yes — Traces: [A-003, VR-007]
- [x] CL-20 Is text contrast readable everywhere, including muted, placeholder and error text? — Yes — Traces: [A-001, VR-002, CP-008]
- [x] CL-21 Can you still read everything at 200% zoom without clipped words? — Yes — Traces: [A-004, VR-007]
- [x] CL-22 Can you use the screen with only a keyboard, with a visible focus ring? — Yes — Traces: [A-005, VR-008, IX-012]

## 7. States and trust

- [x] CL-23 Does every empty state teach a new person what to do first? — Yes — Traces: [ST-001, ST-002, ST-012, CP-010, S-22, A-008]
- [x] CL-24 Does every error state say what went wrong and how to fix it, and does every form show a busy state and a success outcome? — Yes — Traces: [ST-004, ST-005, ST-006, ST-007, ST-009, CP-008, CP-009, S-22, A-008]
- [x] CL-25 Does every visible control do what its label says, and does the chrome fit the app type (real desktop title bar and menu bar; phone bottom tab bar; no fake browser bar or website left rail)? — Yes — Traces: [S-19, S-21, S-23, S-24, VR-001, CP-005, IX-001, IX-002, IX-003, IX-004, IX-005, IX-006, IX-007, IX-008, IX-009, IX-010]

## Owner verdict

- Reviewed by / date: Teck / 2026-12-29
- Any "No", "n/a" or "Unclear" items and what was decided: None. (ST-013 and ST-014 are documented n/a in design.md: the page loads from local sample data and the demo Sync makes no request.)
- Cleared for implementation: yes
