# /designkit.implement

Build the page or app screen from `tasks.md`, using `tokens.css` only. Work phase by phase and tick tasks as they pass.

## What it reads

- `.designkit/memory/constitution.md`
- `designs/NNN-slug/design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md`

## What it writes

- The app files named in `tasks.md` (for a static page: `index.html`, `styles.css`, `app.js`; for an existing app: the files listed in the tasks).
- `designs/NNN-slug/tasks.md`: tick checkboxes while working (`- [ ]` to `- [x]`), and add a `## Blocked` note if a task stops.
- Nothing else.

## Hard rules

- Do not start unless `direction.md` and `tokens.css` exist in the design folder, `tokens.css` has no starter values or placeholder comments, and `tasks.md` exists.
- Do not start if `checklist.md` is missing, or if it has unanswered items or a "No" in the Owner verdict. Report the open items to the owner and stop.
- Build from `tokens.css` only. Every color, font family, font size, line height, spacing value, radius, border, shadow, duration and easing in app CSS and HTML comes from `var(--token)`. No raw hex, `rgb()`, `hsl()` or color names outside `tokens.css`. No font families, sizes or spacing values outside the tokens.
- Media query breakpoints use only the breakpoints documented in `direction.md` (360px, 640px, 900px, 1200px, 1440px). This is the one place raw px values are allowed.
- Styling needs a value with no token? Stop. Add the token to `direction.md` and `tokens.css` first as a small explicit change, then use it. Never improvise a one-off value.
- Follow `direction.md`: same section order, layout, components and states. Follow `design.md`: same copy (`CP` IDs). No lorem ipsum, no filler, no placeholder names, no "coming soon" copy, no extra sections, no extra features, no new dependencies and no build step unless a task says so.
- Every control does what its label says and shows a visible result. Rule: no dead control, no fake window button, no fake browser bar and no disabled primary action to hide a missing function (`S-19`, `S-21`, `S-24`). If a control cannot work, remove it and report the gap.
- Build the right chrome for the surface (`S-23`): a desktop app gets a real working title bar, window controls and menu bar with no marketing left rail; a web app gets a workspace top bar; a mobile app gets a bottom tab bar with 44px+ targets at 360px; a landing page gets no fake window chrome.
- Implement real empty, loading, error, disabled and success states for EVERY list, table and form the design requires. They must be visible and reachable, not commented out.
- Accessibility floors always apply: visible focus, 44px tap targets, headings in order, labels and accessible names, reduced motion.
- Work in phase order: Phase 1 first, then 2, then 3. Inside a phase, run parallel `[P]` tasks together only if they touch different files; otherwise keep the order.
- After each task, run its "Check". Tick the checkbox only when the check passes. If it fails, fix it before moving on.
- Keep changes to the files named in tasks. Do not reformat unrelated code.
- Do not grade the result here; `review` does that. When all phases are done, tell the owner to run `/designkit.review`.

## Steps

1. Run the start checks (direction, tokens, tasks, checklist). Read all five files.
2. For each phase, in order: for each task, make the change, run the check, then tick the task in `tasks.md`.
3. Run the token audit before finishing: search app CSS and HTML for raw hex, `rgb`, `hsl`, and for `font-size`, `padding`, `margin`, `gap` values that are not `var(--...)` or 0. Fix every hit.
4. List every file changed, the phases completed, and any blocked task with its reason.

## Done When

- Every task in Phases 1 to 3 is ticked `[x]`, or listed under `## Blocked` with the reason.
- The page imports the design's `tokens.css` and works at 360px and 1440px.
- The token audit finds no raw color values and no font sizes or spacing values outside tokens in app CSS or HTML.
- All sections from `direction.md` exist in order; all required states are implemented; copy matches `design.md`; every visible control works.
- `tasks.md` is updated, and only the planned app files and `tasks.md` changed.
