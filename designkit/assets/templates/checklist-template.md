# Checklist: {{TITLE}}

> Design folder: designs/{{DESIGN_ID}}-{{SLUG}} | Owner checklist | Date: {{DATE}}
> Answer every item **Yes** or **No** (write **n/a** only for an app item on a landing page). An "n/a", "No" or "Unclear" must be fixed or explained before `implement`.
> Every item traces to requirement IDs (VR/CP/IX/ST) or constitution rules (C/B/A/S). The `checklist` command fills the trace IDs.

## 1. First impression

- [ ] CL-01 Can a stranger tell what this product does within 3 seconds of seeing the first screen? — Yes / No — Traces: [IDs]
- [ ] CL-02 Can you repeat the screen's one idea in one sentence after seeing it once? — Yes / No — Traces: [B-001]
- [ ] CL-03 Does the first screen show the product doing its job (a real UI, demo or product output), not only words? — Yes / No — Traces: [B-002, S-15]
- [ ] CL-04 Does the first screen show real content, not abstract or stock art? — Yes / No — Traces: [IDs, S-10]

## 2. Main action

- [ ] CL-05 Is one action obviously the main action, and can the P1 part ship alone and still make sense? — Yes / No — Traces: [IDs]
- [ ] CL-06 Does the main action say what happens next (no vague "Get started" or "Learn more")? — Yes / No — Traces: [IDs, B-005]

## 3. Content and tone

- [ ] CL-07 Is every sentence real copy about this product, with no lorem ipsum and no filler? — Yes / No — Traces: [IDs, B-005, S-09]
- [ ] CL-08 Does the copy name the person it is for and the problem it solves? — Yes / No — Traces: [IDs]
- [ ] CL-09 Is the tone consistent with the feeling in design.md? — Yes / No — Traces: [IDs]
- [ ] CL-10 Does every headline name one concrete thing, and are all prices, limits and claims true, computed or clearly marked as sample content? — Yes / No — Traces: [IDs, B-005]

## 4. References and copy

- [ ] CL-11 Are at least two real, named references listed, each with a working URL or exact product and a specific borrowed trait (layout, type, color or motion)? — Yes / No — Traces: [B-004, IDs]
- [ ] CL-12 Does each reference say why it fits this product, and can you see the borrowed trait on the screen? — Yes / No — Traces: [B-004, IDs]
- [ ] CL-13 Does every button, tab and menu label say what really happens when used, with no placeholder names ("Acme", "John Doe") or invented numbers anywhere? — Yes / No — Traces: [B-005, S-03]

## 5. Slop scan

- [ ] CL-14 Is the screen free of the first slop family: gradient hero, three icon cards, fake stats, emoji headings, glass panels, single default font, gradient wordmark, stock hero art? — Yes / No — Traces: [S-01..S-12]
- [ ] CL-15 Is the screen free of the second slop family: cream + terracotta palette, oversized serif hero with no anchor, product never shown working, words-and-rules-only, 1-2-3 "how it works" proof, two pricing cards? — Yes / No — Traces: [S-13..S-18]
- [ ] CL-16 Is the screen free of the third slop family: fake browser/window chrome, rows of big stat cards, dead controls, lists or forms with no states, marketing chrome inside an app, a static mock? — Yes / No — Traces: [S-19..S-24]
- [ ] CL-17 Does the palette look chosen for this product, not the framework or "tasteful" template default? — Yes / No — Traces: [S-11, S-13]

## 6. Phone and accessibility

- [ ] CL-18 Would this survive a real phone at 360px wide: no sideways scroll, readable text, working layout? — Yes / No — Traces: [A-002, IDs]
- [ ] CL-19 Is every button, link and field easy to hit with a thumb (at least 44x44px)? — Yes / No — Traces: [A-003, IDs]
- [ ] CL-20 Is text contrast readable everywhere, including muted, placeholder and error text? — Yes / No — Traces: [A-001, IDs]
- [ ] CL-21 Can you still read everything at 200% zoom without clipped words? — Yes / No — Traces: [A-004, IDs]
- [ ] CL-22 Can you use the screen with only a keyboard, with a visible focus ring? — Yes / No — Traces: [A-005, IDs]

## 7. States and trust

- [ ] CL-23 Does every empty state teach a new person what to do first? — Yes / No — Traces: [ST-###, A-008, S-22]
- [ ] CL-24 Does every error state say what went wrong and how to fix it, and does every form show a busy state and a success outcome? — Yes / No — Traces: [ST-###, S-22]
- [ ] CL-25 Does every visible control do what its label says, and does the chrome fit the app type (real desktop title bar and menu bar; phone bottom tab bar; no fake browser bar or website left rail)? — Yes / No — Traces: [S-19, S-21, S-23, S-24, IX-###]

## Owner verdict

- Reviewed by / date:
- Any "No", "n/a" or "Unclear" items and what was decided:
- Cleared for implementation: yes / no
