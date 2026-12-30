# Analyze report: Updraft launch queue

> Design folder: designs/001-launch-queue | Date: 2026-12-29 | Read-only run before review
> Inputs: `design.md`, `direction.md`, `tokens.css`, `tasks.md`, `.designkit/memory/constitution.md` (v3.0.0)
> Nothing in the repository was created, edited or deleted by this run.

## Summary

| Area | Severity if unfixed | Result |
|------|---------------------|--------|
| 1. Coverage | CRITICAL/HIGH | No findings |
| 2. Drift | HIGH | No findings |
| 3. Constitution | CRITICAL | No findings |
| 4. References (B-004) | CRITICAL | No findings |
| 5. Copy pass (B-005) | CRITICAL/HIGH | No findings |
| 6. App screens (S-19 to S-24) | CRITICAL | No findings |
| 7. Vague words | MEDIUM | No findings |
| 8. Missing states and contrast | HIGH | No findings |

**Counts: CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0. Verdict: ready for implement.**

## Findings by area

### 1. Coverage

No findings. All 61 requirement IDs from `design.md` (VR-001..VR-011, CP-001..CP-010, IX-001..IX-022, ST-001..ST-018) appear in `direction.md` (layout, components, gate evidence) and in at least one task in `tasks.md`; the coverage table at the end of `tasks.md` maps every ID to its tasks, with 0 uncovered. ST-017 and ST-018 are documented n/a states with reasons (in-memory board; no request or first-load wait).

### 2. Drift

No findings. Section order matches between `design.md` (title bar and menu bar, toolbar, workspace head and form, four bays, status bar, minimized/closed/About) and `direction.md` section 9. Sections in order and priorities match. Copy in the CP table matches the strings planned in `direction.md` and implemented in `index.html`/`app.js`. `tokens.css` holds 115 `:root` tokens, all 115 used and none undefined (audit of `styles.css` against `tokens.css`); values match the colour, type, spacing, radii, shadow, motion and layout tables in `direction.md` section 14. The token map lists every token.

### 3. Constitution

No findings. The `direction.md` gate lists every rule ID once: C-001..C-003 (3), B-001..B-005 (5), A-001..A-008 (8), S-01..S-24 (24) = 40 rows, all Pass with a token, selector or measurement as evidence; the Violations table says "None.". Section 1 of `direction.md` starts with the one-sentence named idea. The constitution is ratified at v3.0.0 with concrete defaults for colour, type, spacing, motion and the desktop app screen; baseline rules A, B and S are unchanged. No `[NEEDS DIRECTION: ...]` markers remain in `design.md` or `direction.md`.

### 4. References (B-004)

No findings. `design.md` section 4 and `direction.md` section 12 each list three named real products with working URLs: Transmit 5 for Mac (Panic), Flightradar24 and Things 3 for Mac (Cultured Code). Each row gives a specific borrowed trait in layout, type, colour or motion (window chrome with title bar, toolbar and status bar; colour-coded flight tags on dark slate with callsign and time; compact single-action rows and quiet hierarchy), a fit reason for this product, a "do not take" list and the exact selectors or tokens where the trait shows (`.titlebar`, `.toolbar`, `.statusbar`, `.bays`; `--color-desk`, `.strip--grid/airborne/landed`, `.bay__rule--*`; `.strip__action` one per card, 20px callsign over 13px pilot line). No generic or unnamed reference is used.

### 5. Copy pass (B-005)

No findings. Every button, tab and menu label in the Content table names what happens: "Move to grid", "Launch", "Land", "File strip", "Add to waiting", "Sync tower log", "Reset demo", "Log a flight", "Show Waiting bay", "Clear search", "Close about window", "Minimize window", "Maximize window", "Close window", and the eleven menu items. No lorem ipsum, no filler ("unlock the power of", "take it to the next level", "seamlessly", "elevate", "revolutionize", "coming soon") and no placeholder names ("Acme", "John Doe", "Item 1", "Company Name") appear in `design.md`, `direction.md` or the app strings. Headlines name one concrete thing: "Today's launch queue", "Log a launch", "No gliders airborne.", "No flights landed yet.", "About Updraft". Counts, times and strip ids are computed from the sample data and marked "Sample data" in the workspace and "sample data, resets on reload" in the status bar. State messages name the exact result ("G-CKZ moved to Grid.", "Added G-NEW · ASK 21 to Waiting.", "Tower log synced — no new flights. 5 strips on the board.").

### 6. App screens (S-19 to S-24)

No findings. The surface is declared as a desktop app window (`data-app-type="desktop-app"`). Chrome fits the type: 48px title bar with glider mark, wordmark, document title, organisation line and three 44px window control buttons (Minimize window, Maximize window, Close window), plus a 44px menu bar with four real dropdown menus, a toolbar and a status bar; no website left rail, no marketing hero or footer, no fake browser bar or device status bar. Density targets are stated and met: workspace body 13px, mono meta 11-13px, workspace headings 18-20px, h1 24px at 360 and 30px at 640px+, all controls and menu items 44px; strips are 136-150px cards, not table rows. No row of 3+ big stat cards is planned (`statCardRows` will be 0; counts are 13px chips). The real task is the launch queue; the first-viewport control is the first Waiting strip's "Move to grid" button, planned at y=784 inside the 360x800 viewport. Every planned list, table and form has its states: four bay empty states + two search empty states (ST-001..ST-005), form errors (ST-006, ST-009), form busy/disabled (ST-007), form success (ST-008), sync loading (ST-010) and success (ST-011), undo disabled/enabled (ST-012), window minimized/maximized/closed (ST-013..ST-015), dialog (ST-016); board error n/a in-memory (ST-017) and first-load loading n/a (ST-018) have reasons. Every visible control is listed with its visible result; dead controls are forbidden in the plan.

### 7. Vague words

No findings. Scanned `design.md` and `direction.md` for modern, clean, sleek, minimal, airy, bold, striking, elegant, beautiful, stylish, polished, delightful, balanced, dynamic, vibrant, tasteful, premium, cozy, refined, calm, editorial, seamless, intuitive, engaging, effortless, state-of-the-art, cutting-edge, user-friendly, world-class, next-level, unlock the power, elevate, revolutionize. None appears as a style claim; every style statement has a value, a selector or a measured result.

### 8. Missing states and contrast

No findings. For every dynamic part, empty, loading, error, disabled and success are planned or marked n/a with a reason; hover, focus-visible and active exist in the component tables. WCAG 2.1 ratios computed from `tokens.css`: lowest text pair `#47586A` on `#C4E9D2` = 5.55:1 (>= 4.5:1); `#47586A` on the other strip tones `#FFE28C` = 5.75:1, `#C6E6F2` = 5.57:1, `#FFFFFF` = 7.31:1; `#47586A` on `#E2E8EE` = 5.92:1; `#FFFFFF` on `#173D5F` = 11.23:1; `#A3123A` on `#FFFFFF` = 7.76:1 and on `#FBECEF` = 6.78:1; `#111A22` on `#F5F7F9` = 16.37:1; butter `#FFE28C` on desk `#1B2632` = 12.05:1 for focus; focus ring `#173D5F` on chrome = 9.10:1. All meet A-001 and the 3:1 UI floor.

## Verdict

CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0 — ready for implement.
