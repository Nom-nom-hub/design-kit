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
- Every item has: an ID (`CL-01`...), a yes/no answer line, and a trace to real IDs from the design (`VR-###`, `CP-###`, `IX-###`, `ST-###`) or the constitution (`C-###`, `A-###`, `S-###`). No untraced items, no invented IDs.
- At least 15 items. Include these four, worded as yes/no:
  - Can a stranger tell what this product does within 3 seconds of seeing the first screen?
  - Is one action obviously the main action on the page?
  - Is the page free of anything that looks like a generic AI site? (trace to `S-01` to `S-12`)
  - Would this survive a real phone at 360px wide? (trace to `A-002`, `A-003`, `A-004`)
- Group the items: First impression, Main action, Content and tone, Slop scan, Phone and accessibility, States and trust.
- Add page-specific items that test the P1 sections, the copy (is it real and specific?), the states (does the empty state teach the first step? does the error state say what to do next?) and the references.
- No leading or vague questions ("Is the design good?", "Is it user-friendly?"). Ask about something the owner can see and answer Yes or No.
- Leave the answers blank in the template style (`- Yes / No`); the owner fills them. Add an Owner verdict block at the end.
- Keep the checklist short enough to finish in 5 minutes (15 to 25 items).
- Do not answer the checklist yourself. If the owner asks you to, answer only from what is visibly true and cite the evidence.

## Steps

1. Read design, direction, tasks and constitution.
2. Draft 15 to 25 questions across the six groups. For each, replace the template's `[IDs]` with real requirement and rule IDs from the files.
3. Check that the four required questions exist and that every trace ID exists in the source files.
4. Write `checklist.md`. End with the Owner verdict block.

## Done When

- `checklist.md` exists with 15 to 25 items in the six groups.
- Every item is a yes/no question and traces to at least one real requirement or constitution rule ID.
- The four required questions are present (3 seconds, one main action, generic AI site, real phone).
- No answers are filled in by the agent, and no tech questions are included.
- Only `checklist.md` changed.
