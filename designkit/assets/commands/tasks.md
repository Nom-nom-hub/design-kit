# /designkit.tasks

Turn `direction.md` and `tokens.css` into an ordered `tasks.md` that an implementer can follow phase by phase.

## What it reads

- `designs/NNN-slug/design.md`, `direction.md`, `tokens.css`
- `.designkit/memory/constitution.md`
- `.designkit/templates/tasks-template.md`

## What it writes

- `designs/NNN-slug/tasks.md` only.

## Hard rules

- Refuse to start if `direction.md` or `tokens.css` is missing or empty. Implementation never starts without the direction and tokens.
- Group tasks by priority: Phase 1 = P1 sections, Phase 2 = P2, Phase 3 = P3. Nothing from P2 or P3 appears before Phase 1 is complete.
- The first screen, the product doing its job and the main action come first in Phase 1.
- Mark a task `[P]` only when it can run at the same time as the other `[P]` tasks in its phase, meaning it touches different files. If two tasks edit the same file, neither is `[P]`. State the file(s) each task touches.
- Every task cites the requirement IDs it satisfies (`VR-###`, `CP-###`, `IX-###`, `ST-###`). No task without IDs. Do not invent requirements here; if a task needs something that is not in design or direction, stop and send it back to `design` or `direction`.
- One task is one small verifiable change: ID, file(s), action, and a check a person or a command can run ("Check: ...").
- All styling tasks build from `tokens.css` tokens only. No ad-hoc hex values, font sizes, spacing values or new fonts in any task.
- Include tasks for every required state (empty, loading, error, disabled and success where applicable) and for the phone layout at 360px. Do not fold them into vague "polish" tasks. For app screens, give every list, table and form its own state tasks.
- Include a task for every working control in `direction.md` with a check that using it changes visible data or state, and a task that uses every button, link, tab and menu item once to prove none is dead (`S-21`, `S-24`).
- Copy tasks use the exact strings from `design.md` Content (`CP` IDs); no filler, no placeholder names, no vague button labels (`B-005`).
- Finish with a coverage table: every requirement ID from `design.md` mapped to at least one task, or listed as uncovered with the reason.
- Order tasks so the page is viewable after every task, and the P1 phase alone produces a shippable page with the main action and its empty and error states.
- If `tasks.md` already exists, rewrite it completely from the current design and direction. Do not keep stale tasks.

## Steps

1. Check that `direction.md` and `tokens.css` exist and are filled. Read design, direction, tokens and constitution.
2. List the files the build will touch (for a static page: `index.html`, `styles.css`, `app.js`; for an existing app: the specific files from direction).
3. Write Phase 1 tasks. Start with importing tokens, then the screen shell and chrome, the first screen, main action, working P1 controls and P1 sections and their states. Add file(s), check and IDs. Add `[P]` only between tasks on separate files.
4. Write Phases 2 and 3 the same way.
5. Build the coverage table from every ID in `design.md`. Add any missing tasks.
6. Re-read for parallel conflicts and missing checks.

## Done When

- `tasks.md` exists with Phase 1 (P1, first screen and main action first), Phase 2 (P2) and Phase 3 (P3).
- Every task has an ID (`T-###`), file(s), action, a check and at least one requirement ID.
- `[P]` tasks in the same phase never share a file.
- Every dynamic part and every list/table/form on an app screen has tasks for its required states; the 360px behavior has tasks, or each section task carries a 360px check.
- The coverage table maps every VR/CP/IX/ST ID from `design.md` to tasks; uncovered IDs are listed with reasons.
- No task uses a raw hex value, an unlisted font, or a value outside tokens.
- Only `tasks.md` changed.
