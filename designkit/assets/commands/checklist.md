# /designkit.checklist

Write a design review checklist for the owner: plain-English yes/no questions that test whether the design is ready to build. These are the "unit tests for English".

## What it reads

- `designs/NNN-slug/design.md`, `direction.md`, `tasks.md` (if present), `tokens.css`
- `.designkit/memory/constitution.md`
- `.designkit/templates/checklist-template.md`

## What it writes

- `designs/NNN-slug/checklist.md` only.

## Hard rules

- Items are questions for the owner, in plain English. No code, no tech choices. A non-designer must understand every question, so "Yes" always means the design is good.
- Every item has: an ID (`CL-01`...), a yes/no answer line, and a trace to real IDs from the design (`VR-###`, `CP-###`, `IX-###`, `ST-###`) or the constitution (`C-###`, `B-###`, `A-###`, `S-###`). No untraced items, no invented IDs.
- At least 15 items. Include these required questions, worded as yes/no:
  - Can a stranger tell what this product does within 3 seconds of seeing the first screen?
  - Can you repeat the screen's one idea in one sentence after seeing it once? (trace to `B-001`)
  - Does the first screen show the product doing its job (a real UI, demo or product output), not only words? (trace to `B-002`, `S-15`)
  - Is one action obviously the main action on the screen?
  - Is the screen free of all slop families? (trace to `S-01` to `S-24`)
  - Would this survive a real phone at 360px wide? (trace to `A-002`, `A-003`, `A-004`)
  - Are at least two named real references listed, each with a specific borrowed trait and a reason it fits this product? (trace to `B-004`)
  - Does every button, tab and menu label say what really happens when it is used, with no filler or placeholder words anywhere? (trace to `B-005`, `S-09`)
- For an app screen (web app, desktop window, mobile app), also include:
  - Does the chrome fit the app type (real desktop title bar and menu bar; phone bottom tab bar; no fake browser bar or marketing left rail)? (trace to `S-19`, `S-23`)
  - Does every visible control do something when used, and is there one working control in the first screen? (trace to `S-21`, `S-24`)
  - Does every list, table and form show a helpful empty state, a loading state where it waits, and an error state that says how to fix it? (trace to `S-22`, `A-008`)
  - Is the first screen the real working task, not a row of big number cards? (trace to `S-20`, `S-23`)
- Group the items: First impression, Main action, Content and tone, References and copy, Slop scan, Phone and accessibility, States and trust (landing page) or App controls and states (app screen).
- Add page-specific items that test the P1 sections, the copy (is it real and specific?), the states (does the empty state teach the first step? does the error state say what to do next?) and the references.
- No leading or vague questions ("Is the design good?", "Is it user-friendly?"). Ask about something the owner can see and answer Yes or No.
- Leave the answers blank in the template style (`- Yes / No`); the owner fills them. Add an Owner verdict block at the end.
- Keep the checklist short enough to finish in 5 minutes (15 to 25 items).
- Do not answer the checklist yourself. If the owner asks you to, answer only from what is visibly true and cite the evidence.

## Steps

1. Read design, direction, tasks and constitution. Note the surface (landing page or app screen).
2. Draft 15 to 25 questions across the groups. For each, replace the template's `[IDs]` with real requirement and rule IDs from the files.
3. Check that the required questions exist and that every trace ID exists in the source files.
4. Write `checklist.md`. End with the Owner verdict block.

## Done When

- `checklist.md` exists with 15 to 25 items in the right groups for the surface.
- Every item is a yes/no question and traces to at least one real requirement or constitution rule ID.
- The required questions are present (3 seconds, repeatable idea, product doing its job, one main action, all slop families, real phone, named references, copy pass), plus the app questions for an app screen.
- No answers are filled in by the agent, and no tech questions are included.
- Only `checklist.md` changed.
