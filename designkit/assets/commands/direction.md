# /designkit.direction

Turn `design.md` into `direction.md` and a real `tokens.css` the app will import. This is the pixel-level plan: every value concrete, every reference real, every rule checked.

## What it reads

- `.designkit/memory/constitution.md` (ratified).
- `designs/NNN-slug/design.md` (clarified: no open `[NEEDS DIRECTION: ...]`).
- `.designkit/templates/direction-template.md` and `.designkit/templates/tokens.css`.
- Font sources and assets the project already has (do not plan a font you cannot load).
- The reference sites or products named in `design.md` section 4 (open or inspect them again before borrowing a trait).

## What it writes

- `designs/NNN-slug/direction.md`
- `designs/NNN-slug/tokens.css`

## Hard rules

- Stop if the inputs are not ready: no `design.md`, no ratified constitution, or any `[NEEDS DIRECTION: ...]` marker left. Tell the owner to run `/designkit.clarify` first.
- Reference gate (B-004): STOP and send the work back to `design` if `design.md` has fewer than TWO named real reference sites or products, or if any reference lacks a working URL or exact product name, a specific borrowed trait (layout, type, color or motion), or a reason it fits this product. Generic or unnamed references ("clean and modern", "SaaS dashboards", "Dribbble inspiration", "Apple-like", "minimal", a bare URL with no trait) do not count. In `direction.md` section 5, repeat the two or more references in the B-004 table with four columns: Reference (name + URL or exact product), Borrowed trait (layout / type / color / motion), Why it fits this product (one sentence), and Where it shows (token / layout / selector). Every borrowed trait MUST land in at least one concrete value or layout choice below. A reference that is listed and never used is drift.
- Named idea (B-001): `direction.md` section 1 MUST start with `**Named idea (B-001):**` and ONE sentence a stranger could repeat: `The page that ...` for a landing page, or `The app that ...` / `The screen that ...` for an app screen. It names one thing a person can see on the screen (a visual, a working control, a layout), never a feeling. Do not list two ideas or three adjectives. If the design has no single idea, choose the one the screen will be remembered by and say what you dropped. `review` quotes this sentence and fails if the screen is not built around it.
- The named idea and the layout must show the product doing its job (B-002, S-15): on a landing page, plan a rendered product UI, UI mock or live demo with real sample content and a visible state in the first viewport (or immediately after the copy at phone width); on an app screen, plan the working app itself with its real task and data in the first viewport. Do not plan a page made only of text, rules, borders and flat fills (S-16), a numbered 1-2-3 "how it works" list as the main proof (S-17), or two pricing cards side by side (S-18). Plan at least one real visual anchor: an image, a drawn illustration or a rendered product UI.
- App screens (web app screen, desktop app window, mobile app screen): declare the app type and plan the real task, the first-viewport working control, and every list, table, form and settings surface with its states (`S-19` to `S-24`):
  - Chrome fits the type (`S-23`): desktop app = real window title bar, working minimize/maximize/close controls, menu bar, status bar, NO website marketing left rail; web app = workspace top bar and in-workspace navigation; mobile app = app header and bottom tab bar (or equivalent thumb bar) with 44px+ targets at 360px. No fake browser bar, fake title bar or fake device status bar (`S-19`).
  - Density (`S-23`): workspace body 13-16px, workspace headings 18-28px, h1 40px or less inside the app, table/list rows 32-48px in a desktop app, no hero or marketing footer inside the workspace.
  - Real controls (`S-21`, `S-24`): every button, tab, toggle, menu item and field is listed with what it changes. If a control cannot work, it is not planned. At least one working control in the first viewport changes visible data or state. No disabled primary action hiding a missing feature.
  - States (`S-22`): for every list, table and form, give empty (teaches the first step), loading, error, disabled and success states, or write "n/a: <reason>" only when a state cannot occur. States must be reachable on the running screen.
  - No row of 3+ equal big-number stat cards as the dashboard (`S-20`); a total or count as one line of text is fine.
- Every choice is concrete. No adjectives without a value. Banned unless followed by a number: modern, clean, sleek, minimal, airy, bold, striking, elegant, beautiful, stylish, polished, delightful, balanced, dynamic, vibrant, tasteful, premium, cozy, refined, calm, editorial.
- Exact values only: hex colors (`#RRGGBB`), font families with fallbacks and a real source, a type scale with sizes, line heights, letter spacing and weights, a spacing scale, radii, border weights, shadows, motion durations in ms with cubic-bezier easings, container width, gutters, breakpoints in px and column counts.
- Cover every section from `design.md` in the same order and with the same priority: desktop layout and phone layout (360px). Text wireframes are fine.
- Components: for every component, give exact tokens for default, hover, focus-visible, active, disabled, empty, loading and error. Write "n/a: <reason>" only when a state cannot exist. Focus-visible always exists.
- `tokens.css`: valid standalone CSS with only `:root` custom properties (no selectors, no resets, no component CSS). It must contain every token used by `direction.md`, and every value needed by `design.md`. No unused tokens. Replace every starter value; no placeholder text and no "STARTER" comments left.
- Token names follow the starter: `--color-*`, `--font-*`, `--text-*`, `--leading-*`, `--tracking-*`, `--weight-*`, `--space-*`, `--radius-*`, `--border-*`, `--shadow-*`, `--duration-*`, `--ease-*`, `--container-max`, `--gutter`, `--section-gap`, `--header-height`, `--z-*`. Add a token only if you document it here.
- Keep the breakpoints documented in both files: 360px (min phone), 640px, 900px, 1200px, 1440px (wide check). Custom properties cannot be used inside media queries, so also record the breakpoints as plain px in `direction.md`.
- Constitution check gate: list EVERY rule from the constitution (`C-###`, `B-001` to `B-005`, `A-###`, `S-01` to `S-24`, and any `S-25`+). Each row is Pass or Fail with evidence (the token or measurement that proves it). Any Fail must be fixed, or justified in the Violations table with: why it fails, why it is unavoidable, the alternative rejected, and the owner's written approval. A slop rule (`S-###`), a bar rule (`B-###`) or an accessibility floor (`A-###`) fails by default; fix it. Do not move on with an unexplained Fail.
- Phone behavior at 360px is required for every section, not a summary like "stacks nicely". Say what stacks, what wraps, what is hidden (with the reason), and which tokens set spacing and tap sizes.
- Contrast: compute every text/background pair you plan to use against WCAG 2.1 (4.5:1 for body text, 3:1 for large text). Record the ratios in the Color table. If a pair fails, change the value now.
- `direction.md` and `tokens.css` must agree exactly. A value in one and not the other is drift.

## Steps

1. Check inputs and stop conditions. Read the constitution, design and templates. Run the B-004 reference gate; if it fails, stop and report exactly which references are missing what.
2. Choose the direction that fits the feeling and the named references. Write the one-sentence named idea first; every layout choice must serve it. For each reference, write the borrowed trait and the token, layout block or component where it lands.
3. Write `tokens.css` from the starter with the exact values.
4. Write `direction.md`: named idea in section 1, summary, color (with contrast ratios), type, spacing, radii/borders/shadows, motion, grid and breakpoints, layout per section (desktop and phone), app chrome and task controls when it is an app screen, components with all states, phone behavior, references table (B-004), constitution check gate, token map.
5. Verify contrast pairs and token coverage. Search both files for leftover starter values and banned adjectives.
6. Complete the constitution gate. Fix fails in both files; record any approved violation with the owner's written approval. If an owner approval is needed and missing, stop and ask.

## Done When

- `direction.md` and `tokens.css` exist in the design folder; no `[NEEDS DIRECTION: ...]` markers remain.
- Section 1 of `direction.md` starts with a one-sentence `Named idea (B-001)` that names a visible thing, and the layout plan shows the product doing its job with at least one visual anchor (image, drawn illustration or rendered product UI; on an app screen, the working app).
- Section 5 lists at least two named real references, each with URL or exact product, borrowed trait (layout/type/color/motion), fit reason and where it shows on the screen (`B-004`).
- Every section of `design.md` has a desktop layout and a 360px layout here, in the same order and priority.
- Every component has all applicable states: hover, focus-visible, active, disabled, empty, loading, error. App screens list every list, table and form state and every working control (`S-21`, `S-22`, `S-24`).
- Every value in `direction.md` maps to a token in `tokens.css`, and every token is used.
- `tokens.css` has no starter values or placeholders and parses as CSS.
- The constitution check gate lists every rule ID (including `B-001` to `B-005` and `S-01` to `S-24` plus any `S-25`+) with Pass/Fail and evidence; every Fail is fixed or justified in the Violations table with owner approval.
- Contrast ratios are recorded and meet `A-001`.
- Only these two files changed.
