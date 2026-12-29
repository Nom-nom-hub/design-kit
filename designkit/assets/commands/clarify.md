# /designkit.clarify

Ask sharp questions about the design and write the answers back into `design.md`. Questions are about taste and scope only.

## What it reads

- `designs/NNN-slug/design.md` (the design being clarified).
- `.designkit/memory/constitution.md`.
- Previous answers in the design's Clarifications log (never ask twice).

## What it writes

- `designs/NNN-slug/design.md` only: the answers in the sections they affect, plus a `## Clarifications` log at the end.

## Hard rules

- Ask at most 5 questions, ONE AT A TIME. Wait for the answer before asking the next.
- Only ask about taste or scope that `design.md` cannot answer: which feeling wins when two conflict, which section can ship first, which content is real, what to show when there is nothing.
- Never ask about tech (colors, fonts, layout mechanics, frameworks). That is `direction`'s job.
- Never ask what `design.md` or the constitution already answers.
- One question per message. Give 2 to 3 concrete options and a recommendation. No compound questions.
- Prefer the `[NEEDS DIRECTION: ...]` markers already in the file, then vague or untestable sections, then scope conflicts. Skip anything that would not change the design.
- Record each answer in the section it belongs to, not only in the log. Remove the resolved `[NEEDS DIRECTION: ...]` marker. Update the requirement, state or content rows the answer changes.
- Log format: `### YYYY-MM-DD`, then `Q1: ...` and `A1: ...` for each asked question.
- If nothing is unclear, say "No questions: design.md is clear enough for direction." and do not edit the file.
- Do not "fix" the design to match your own taste. The owner decides; you record.

## Steps

1. Read `design.md` and the constitution. List every gap, marker and vague phrase. Drop anything design.md already answers.
2. Rank the rest by impact on the build. Keep at most 5.
3. Ask question 1 with options and your recommendation. Wait. Record the answer in the file and in the log.
4. Repeat until the 5-question limit or no important gaps remain.
5. Re-read the edited design for consistency (sections, requirement tables, states, success checks).

## Done When

- Each asked question was asked alone, in order, with options and a recommendation; no more than 5 in total.
- Every answer appears in the section it affects and in the Clarifications log with date, question and answer.
- Resolved `[NEEDS DIRECTION: ...]` markers are removed; remaining ones are genuinely unresolved and listed in your closing message.
- No tech decisions were asked or recorded.
- Only `design.md` changed; if nothing was asked, nothing changed.
