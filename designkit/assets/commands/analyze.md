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
  - CRITICAL: blocks the build or breaks a MUST. Missing `direction.md` or `tokens.css`, a constitution MUST/MUST NOT violation (including a bar rule `B-###`), a missing P1 requirement in direction or tasks, a text contrast pair below the floor, a missing main action, a missing or generic `Named idea (B-001)` sentence, no product UI planned (`B-002`, `S-15`), a missing second named reference or a generic/unnamed reference or a missing borrowed trait or fit reason (`B-004`), filler copy, placeholder names, a label that does not match its action, or an invented number (`B-005`), a dead or missing control planned, a list/table/form with no state plan, fake app chrome, a stat-card dashboard, or a static mock with no working task (`S-19` to `S-24`).
  - HIGH: a real gap that will cause rework. A requirement from `design.md` with no direction value or no task, drift between design and direction (section order, priority, copy, state), a missing state (empty/loading/error), a `tokens.css` value that differs from `direction.md`, a slop rule at risk (`S-01` to `S-24` or any `S-25`+), a vague control label, a headline that names no concrete thing.
  - MEDIUM: an inconsistency that should be fixed before implementation. P2/P3 coverage gaps, vague wording, missing evidence in the constitution gate, missing phone detail.
  - LOW: wording, naming, typos, formatting nits.
- Check at least these eight areas and name each one in the report:
  1. Coverage: every VR/CP/IX/ST ID from `design.md` appears in `direction.md` (or is intentionally visual-only) and in at least one task. Report uncovered IDs.
  2. Drift: section order and priorities match between `design.md` and `direction.md`; components and states exist in both; copy and numbers agree; `tokens.css` matches `direction.md` value for value; no token unused or undefined.
  3. Constitution: every MUST and MUST NOT rule (`C-`, `B-`, `A-`, `S-`) is honored or has an approved violation. Check the constitution gate table for rules that are missing or marked Pass without evidence, check that it includes `B-001` to `B-005` and `S-01` to `S-24` (plus any `S-25`+), and check that `direction.md` section 1 has the named idea sentence.
  4. References (`B-004`): `design.md` section 4 and `direction.md` section 5 each list at least two references. Every row needs a real name plus a working URL or the exact product and platform, a specific borrowed trait in layout, type, color or motion, and a reason it fits this product. Report every missing piece. Generic or unnamed references ("clean and modern", "SaaS dashboards", "Dribbble inspiration", "Apple-like", "minimal", a bare URL with no borrowed trait) are CRITICAL. Check that each borrowed trait lands in a token, layout block or component in `direction.md`.
  5. Copy pass (`B-005`): scan every quoted string in `design.md` Content and `direction.md` for lorem ipsum, filler ("unlock the power of", "take it to the next level", "seamlessly", "elevate", "revolutionize", "game-changer", "cutting-edge", "AI-powered"), "coming soon", and placeholder names ("Acme", "John Doe", "Item 1", "Company Name", "Lorem"). List every button, tab, menu item and control label in Content and check that it names what happens; flag vague labels ("Submit", "Continue", "Get started", "Learn more", "Click here", "OK", "Go", icon-only controls with no name). Check that every headline names one concrete thing, and that every number, price, count and claim is true, computed from data, or marked as sample content. Report each hit with the CP ID.
  6. App screens (`S-19` to `S-24`), when the design's surface is a web app screen, desktop app window or mobile app screen: check the app type is declared; `S-19` no fake chrome; `S-20` no row of 3+ big stat-card cards as the main content; `S-21` no dead control planned; `S-22` every planned list, table and form has empty, loading, error, disabled and success states (with "n/a: reason" only where a state cannot exist); `S-23` chrome fits the type (desktop: real title bar, window controls, menu bar, no marketing left rail; web: workspace top bar; mobile: bottom tab bar with 44px+ targets at 360px); no fake chrome; density targets are stated (body 13-16px, headings 18-28px, rows 32-48px for desktop). `S-24` the screen has a working control in the first viewport that changes visible data or state. For a landing page, mark this area "n/a: landing page" unless a landing page includes an app mock.
  7. Vague words: scan `design.md` and `direction.md` for empty words without a value: modern, clean, sleek, minimal, airy, bold, striking, elegant, beautiful, stylish, polished, delightful, balanced, dynamic, vibrant, tasteful, premium, cozy, refined, calm, editorial, seamless, intuitive, engaging, effortless, state-of-the-art, cutting-edge, user-friendly, world-class, next-level, unlock the power, elevate, revolutionize.
  8. Missing states and contrast: for every dynamic part, empty, loading, error, disabled, hover, focus-visible and active exist where they can occur. Check ST IDs against components and tasks. Recompute every foreground/background pair in `tokens.css` with WCAG 2.1. Body text below 4.5:1, or large text or UI below 3:1, is a finding. Show the computed ratio.
- Every finding has: ID (`AN-001`...), severity, area, location (file and section or line), what is wrong, why it matters, and a concrete fix. No finding without a location and a fix.
- Do not invent requirements or redesign. Report against the files as they are and against the constitution.
- Summary table first, then findings grouped by severity. If an area has no findings, say "No findings" for it.
- End with counts: `CRITICAL n | HIGH n | MEDIUM n | LOW n` and a one-line verdict: any CRITICAL or HIGH finding means "not ready for implement".

## Steps

1. Read the constitution and all four design files. If one is missing, note it and continue with what exists.
2. Run the eight checks. For contrast, compute numeric ratios from the hex values.
3. Write findings in the table format and assign severities.
4. Double-check each finding is true (quote the exact text or value you compared).
5. Print the report. Confirm in your last line that no files were changed.

## Done When

- The report covers coverage, drift, constitution, references, copy pass, app screens, vague words, missing states and contrast, each with findings or "No findings" (or "n/a: landing page" for app screens).
- Every finding has an ID, severity (CRITICAL/HIGH/MEDIUM/LOW), location, issue and fix.
- The named idea sentence, the `B-###` rules (including references `B-004` and the copy pass `B-005`), and the full slop list (`S-01` to `S-24` plus any `S-25`+) were checked.
- Contrast findings show computed ratios.
- Counts and the readiness verdict are printed.
- No file in the repository was created, edited or deleted.
