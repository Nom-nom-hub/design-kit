# /designkit.constitution

Create or amend the project's design constitution: the look rules every later command must obey. Run it once at the start, then only to amend.

## What it reads

- `.designkit/memory/constitution.md` (the current file; it starts as a template copy).
- `.designkit/templates/constitution-template.md` (the baseline shape, the bar to clear and the slop list).
- The project's README, existing pages or CSS, and brand assets, only to learn real facts (product name, what it does, who uses it).
- Answers from the owner in this conversation.

## What it writes

- `.designkit/memory/constitution.md` only.

## Hard rules

- Fill every draft placeholder: "DRAFT", "[Replace: ...]", "[not yet]", "[YYYY-MM-DD]". Leave no placeholder text behind.
- Keep 3 to 5 core principles (`C-001`...). Each is one sentence with MUST or MUST NOT, and a person can check it by looking at the page.
- Design defaults (color, type, spacing, motion, app screens) must be concrete: real values, counts or rules, not adjectives.
- Keep accessibility floors `A-001` to `A-008` as written. Do not weaken them.
- Keep the bar rules `B-001` to `B-005` as written. Do not weaken them. `B-004` requires two named real references with borrowed traits and a fit reason; `B-005` is the copy pass.
- Keep the baseline slop list `S-01` to `S-24` as written (three families: the loud AI defaults, the "tasteful" defaults, and the app-screen defaults). Add project-specific slop rules as `S-25`, `S-26`, ... only if the project has its own clichés.
- No vague words ("modern", "clean", "sleek", "beautiful", "minimal", "tasteful", "editorial") without a number or a test.
- Versioning: first ratification is `1.0.0`. Later: MAJOR when a rule is removed or reversed, MINOR when a rule is added, PATCH when wording changes only.
- Set `Ratified` on the first ratification. Update `Last amended` on every change. Add one row to the Amendment log for every version.
- If a field is genuinely unknown, ask the owner at most 3 short questions before inventing anything. Otherwise use the product's real facts.
- Do not write tokens, page code, design files or templates here. Stop when the constitution is ratified.

## Steps

1. Read the current constitution and the template. Check the version line to see if this is the first run (draft) or an amendment.
2. Learn the product in one pass: README, existing pages, the owner's words. On the first run, ask up to 3 questions only if the product and its audience are unclear.
3. First run: write `C-001`... with real principles, write concrete defaults (including the app-screen defaults if the project has app screens), keep `A-001` to `A-008`, `B-001` to `B-005` and `S-01` to `S-24`, add `S-25`+ if needed. Set `Version: 1.0.0`, `Ratified: <today>`, `Last amended: <today>`. Replace the status line so "DRAFT" is gone. Add the amendment log row.
4. Amendment: change only the rules the owner asked to change. Bump the version by the rules above, update `Last amended`, add an amendment log row. Show a short summary (rule IDs added, changed, removed).
5. Re-read the file top to bottom. Fix vague wording and leftover placeholders.

## Done When

- `.designkit/memory/constitution.md` has no "DRAFT", "[Replace" or "[not yet]" text.
- Version is `1.0.0` or higher, `Ratified` and `Last amended` dates are set, and at least one Amendment log row matches the version.
- At least 3 core principles (`C-###`) exist and each is checkable.
- Color, type, spacing and motion defaults each have a value or a rule a person can test; app-screen defaults are filled when the project has app screens.
- `A-001` to `A-008`, `B-001` to `B-005` and `S-01` to `S-24` are all present with their IDs unchanged.
- No other file changed.
