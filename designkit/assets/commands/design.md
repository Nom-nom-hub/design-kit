# /designkit.design

Write `design.md` for one page or screen before any pixels. This is the design spec: who it is for, the feeling, real references, content, sections, states and measurable success checks.

## What it reads

- `.designkit/memory/constitution.md` (must be ratified: version 1.0.0 or higher, no "DRAFT").
- `.designkit/templates/design-template.md`.
- The owner's brief, existing product copy and product facts.
- Real reference sites (open them; never cite a site you have not checked).

## What it writes

- `designs/NNN-slug/design.md` only.
- Create the folder with `python3 .designkit/scripts/new_design.py "<page name>"`. Use the path it prints. If the owner already named a design folder, fill that folder's `design.md`.

## Hard rules

- No tech choices: no frameworks, libraries, CSS approaches, hex colors, font names, spacing values or grid systems. Those belong to `direction`.
- Stop if the constitution is still a draft. Tell the owner to run `/designkit.constitution` first.
- Reference 2 to 3 REAL sites with working URLs. For each: what to take and what not to take. Never invent a site, a page or a claim about one. If a reference is unresolved, write `[NEEDS DIRECTION: reference for ...]`.
- Write real copy in the Content section. No lorem ipsum. No filler ("unlock the power of", "take it to the next level", "seamlessly").
- Requirements get IDs and never change: `VR-###` visual, `CP-###` content, `IX-###` interaction, `ST-###` states. Every requirement has a priority P1, P2 or P3.
- Every section in "Sections in order" has a priority. P1 is the hero and the main action, and P1 can ship alone. P2 and P3 are later.
- Name the states for every dynamic part: default, empty, loading, error, disabled, success where they can occur. Write "n/a: reason" only when a state cannot exist.
- Every unresolved taste or scope gap is marked `[NEEDS DIRECTION: ...]`. Do not guess taste.
- Success checks must be measurable. Keep these five and add page-specific numbers: contrast at least 4.5:1 for body text (3:1 for large text), no sideways scroll at 360px wide, tap targets at least 44x44px, empty and error states shown, text readable at 200% zoom.
- Do not describe style with empty words ("modern", "clean", "sleek", "beautiful", "minimal", "stunning"). Describe what a person sees: "left-aligned", "ruled paper lines", "one red button".

## Steps

1. Check the constitution. If it is a draft, stop. Read it fully.
2. Create the design folder with the helper script. Read the design template.
3. Fill every template section for this one page or screen, in order. Keep the tables.
4. Check IDs: at least one VR, CP, IX and ST requirement; each ID is unique; each requirement appears in Sections, States or Interactions; priorities are set.
5. Check references: open each URL. Record what you actually saw.
6. Check measurements: the five baseline success checks are present with numbers.
7. Mark anything you could not decide as `[NEEDS DIRECTION: ...]`. Run a vague-word pass and replace empty adjectives with observable descriptions.

## Done When

- `designs/NNN-slug/design.md` exists and follows the template with no empty sections.
- 2 to 3 real reference URLs are listed, each with "take" and "do not take".
- Requirements exist in all four families (VR, CP, IX, ST); every one has a priority; every section has a priority; P1 contains the hero and the main action.
- States cover at least empty and error for each dynamic part.
- The five baseline success checks are present with numbers, plus any page-specific checks.
- No hex colors, font names, frameworks or CSS libraries appear.
- Unresolved taste gaps are marked `[NEEDS DIRECTION: ...]`.
- Only `design.md` was created or changed.
