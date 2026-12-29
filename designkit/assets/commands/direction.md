# /designkit.direction

Turn `design.md` into `direction.md` and a real `tokens.css` the app will import. This is the pixel-level plan: every value concrete, every rule checked.

## What it reads

- `.designkit/memory/constitution.md` (ratified).
- `designs/NNN-slug/design.md` (clarified: no open `[NEEDS DIRECTION: ...]`).
- `.designkit/templates/direction-template.md` and `.designkit/templates/tokens.css`.
- Font sources and assets the project already has (do not plan a font you cannot load).

## What it writes

- `designs/NNN-slug/direction.md`
- `designs/NNN-slug/tokens.css`

## Hard rules

- Stop if the inputs are not ready: no `design.md`, no ratified constitution, or any `[NEEDS DIRECTION: ...]` marker left. Tell the owner to run `/designkit.clarify` first.
- Every choice is concrete. No adjectives without a value. Banned unless followed by a number: modern, clean, sleek, minimal, airy, bold, striking, elegant, beautiful, stylish, polished, delightful, balanced, dynamic, vibrant.
- Exact values only: hex colors (`#RRGGBB`), font families with fallbacks and a real source, a type scale with sizes, line heights, letter spacing and weights, a spacing scale, radii, border weights, shadows, motion durations in ms with cubic-bezier easings, container width, gutters, breakpoints in px and column counts.
- Cover every section from `design.md` in the same order and with the same priority: desktop layout and phone layout (360px). Text wireframes are fine.
- Components: for every component, give exact tokens for default, hover, focus-visible, active, disabled, empty, loading and error. Write "n/a: <reason>" only when a state cannot exist. Focus-visible always exists.
- `tokens.css`: valid standalone CSS with only `:root` custom properties (no selectors, no resets, no component CSS). It must contain every token used by `direction.md`, and every value needed by `design.md`. No unused tokens. Replace every starter value; no placeholder text and no "STARTER" comments left.
- Token names follow the starter: `--color-*`, `--font-*`, `--text-*`, `--leading-*`, `--tracking-*`, `--weight-*`, `--space-*`, `--radius-*`, `--border-*`, `--shadow-*`, `--duration-*`, `--ease-*`, `--container-max`, `--gutter`, `--section-gap`, `--header-height`, `--z-*`. Add a token only if you document it here.
- Keep the breakpoints documented in both files: 360px (min phone), 640px, 900px, 1200px, 1440px (wide check). Custom properties cannot be used inside media queries, so also record the breakpoints as plain px in `direction.md`.
- Constitution check gate: list EVERY rule from the constitution (`C-###`, `A-###`, `S-01` to `S-12`, and any `S-13`+). Each row is Pass or Fail with evidence (the token or measurement that proves it). Any Fail must be fixed, or justified in the Violations table with: why it fails, why it is unavoidable, the alternative rejected, and the owner's written approval. A slop rule (`S-###`) or an accessibility floor (`A-###`) fails by default; fix it. Do not move on with an unexplained Fail.
- Phone behavior at 360px is required for every section, not a summary like "stacks nicely". Say what stacks, what wraps, what is hidden (with the reason), and which tokens set spacing and tap sizes.
- Contrast: compute every text/background pair you plan to use against WCAG 2.1 (4.5:1 for body text, 3:1 for large text). Record the ratios in the Color table. If a pair fails, change the value now.
- `direction.md` and `tokens.css` must agree exactly. A value in one and not the other is drift.

## Steps

1. Check inputs and stop conditions. Read the constitution, design and templates.
2. Choose the direction that fits the feeling and references. Pick concrete families, colors, scale, spacing and motion.
3. Write `tokens.css` from the starter with the exact values.
4. Write `direction.md`: summary, color (with contrast ratios), type, spacing, radii/borders/shadows, motion, grid and breakpoints, layout per section (desktop and phone), components with states, phone behavior, constitution check gate, token map.
5. Verify contrast pairs and token coverage. Search both files for leftover starter values and banned adjectives.
6. Complete the constitution gate. Fix fails in both files; record any approved violation with the owner's written approval. If an owner approval is needed and missing, stop and ask.

## Done When

- `direction.md` and `tokens.css` exist in the design folder; no `[NEEDS DIRECTION: ...]` markers remain.
- Every section of `design.md` has a desktop layout and a 360px layout here, in the same order and priority.
- Every component has all applicable states: hover, focus-visible, active, disabled, empty, loading, error.
- Every value in `direction.md` maps to a token in `tokens.css`, and every token is used.
- `tokens.css` has no starter values or placeholders and parses as CSS.
- The constitution check gate lists every rule ID with Pass/Fail and evidence; every Fail is fixed or justified in the Violations table with owner approval.
- Contrast ratios are recorded and meet `A-001`.
- Only these two files changed.
