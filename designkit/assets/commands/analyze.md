# /designkit.analyze

Read-only cross-check of `design.md`, `direction.md`, `tasks.md` and the constitution. Report problems; do not fix them.

## What it reads

- `.designkit/memory/constitution.md`
- `designs/NNN-slug/design.md`, `direction.md`, `tokens.css`, `tasks.md`
- `designs/NNN-slug/checklist.md` if it exists (to spot untraced items)

## What it writes

- Nothing. Strictly read-only: do not create, edit, move or delete any file, and do not run formatters or generators. Print the report in the conversation.

## Hard rules

- Read-only, always. If a file is missing, report it as a finding instead of creating it.
- Severity scale (the same model as GitHub Spec Kit's analyze):
  - CRITICAL: blocks the build or breaks a MUST. Missing `direction.md` or `tokens.css`, a constitution MUST/MUST NOT violation (including a bar rule `B-###`), a missing P1 requirement in direction or tasks, a text contrast pair below the floor, a missing main action, a missing or generic `Named idea (B-001)` sentence, no product UI planned (`B-002`, `S-15`).
  - HIGH: a real gap that will cause rework. A requirement from `design.md` with no direction value or no task, drift between design and direction (section order, priority, copy, state), a missing state (empty/loading/error), a `tokens.css` value that differs from `direction.md`, a slop rule at risk (`S-01` to `S-18` or any `S-19`+).
  - MEDIUM: an inconsistency that should be fixed before implementation. P2/P3 coverage gaps, vague wording, missing evidence in the constitution gate, missing phone detail.
  - LOW: wording, naming, typos, formatting nits.
- Check at least these six areas and name each one in the report:
  1. Coverage: every VR/CP/IX/ST ID from `design.md` appears in `direction.md` (or is intentionally visual-only) and in at least one task. Report uncovered IDs.
  2. Drift: section order and priorities match between `design.md` and `direction.md`; components and states exist in both; copy and numbers agree; `tokens.css` matches `direction.md` value for value; no token unused or undefined.
  3. Constitution: every MUST and MUST NOT rule (`C-`, `B-`, `A-`, `S-`) is honored or has an approved violation. Check the constitution gate table for rules that are missing or marked Pass without evidence, check that it includes `B-001` to `B-003` and `S-01` to `S-18` (plus any `S-19`+), and check that `direction.md` section 1 has the named idea sentence.
  4. Vague words: scan `design.md` and `direction.md` for empty words without a value: modern, clean, sleek, minimal, airy, bold, striking, elegant, beautiful, stylish, polished, delightful, balanced, dynamic, vibrant, tasteful, premium, cozy, refined, calm, editorial, seamless, intuitive, engaging, effortless, state-of-the-art, cutting-edge, user-friendly, world-class, next-level, unlock the power, elevate, revolutionize.
  5. Missing states: for every dynamic part, empty, loading, error, disabled, hover, focus-visible and active exist where they can occur. Check ST IDs against components and tasks.
  6. Contrast: recompute every foreground/background pair in `tokens.css` with WCAG 2.1. Body text below 4.5:1, or large text or UI below 3:1, is a finding. Show the computed ratio.
- Every finding has: ID (`AN-001`...), severity, area, location (file and section or line), what is wrong, why it matters, and a concrete fix. No finding without a location and a fix.
- Do not invent requirements or redesign. Report against the files as they are and against the constitution.
- Summary table first, then findings grouped by severity. If an area has no findings, say "No findings" for it.
- End with counts: `CRITICAL n | HIGH n | MEDIUM n | LOW n` and a one-line verdict: any CRITICAL or HIGH finding means "not ready for implement".

## Steps

1. Read the constitution and all four design files. If one is missing, note it and continue with what exists.
2. Run the six checks. For contrast, compute numeric ratios from the hex values.
3. Write findings in the table format and assign severities.
4. Double-check each finding is true (quote the exact text or value you compared).
5. Print the report. Confirm in your last line that no files were changed.

## Done When

- The report covers coverage, drift, constitution, vague words, missing states and contrast, each with findings or "No findings".
- Every finding has an ID, severity (CRITICAL/HIGH/MEDIUM/LOW), location, issue and fix.
- The named idea sentence, the `B-###` rules and the full slop list (`S-01` to `S-18` plus any `S-19`+) were checked.
- Contrast findings show computed ratios.
- Counts and the readiness verdict are printed.
- No file in the repository was created, edited or deleted.
