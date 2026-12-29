# Analyze report: Potluck landing page

> Read-only cross-check of `design.md`, `direction.md`, `tokens.css`, `tasks.md` and `checklist.md` against `.designkit/memory/constitution.md` (v1.0.0).
> Date: 2026-12-29. Checked before implementation.
> `analyze` writes nothing. This copy was saved by the owner (Teck) for the record. No file was created, edited or deleted by the analysis.

## Summary

| # | Area | Result | Findings |
|---|------|--------|----------|
| 1 | Coverage | Pass | No findings |
| 2 | Drift | Pass | No findings |
| 3 | Constitution | Pass | No findings |
| 4 | Vague words | Pass | No findings |
| 5 | Missing states | Pass | No findings |
| 6 | Contrast | Pass | No findings |

**CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0** — Ready for implement.

## 1. Coverage

No findings.

- `design.md` has 39 requirement IDs: 11 VR, 10 CP, 10 IX, 8 ST.
- Every ID appears in `direction.md` (sections 8, 9 or 10) and in at least one task in `tasks.md`.
- The coverage table in `tasks.md` lists all 39 IDs; every listed task ID (T-001 to T-017) exists, and every task cites at least one requirement ID.
- `ST-006` (loading) is marked n/a with a reason: the demo box adds cards locally with no network request. It maps to T-006 and T-007, which keep it n/a and add no fake loading UI.
- Every checklist item (`CL-01` to `CL-21`) traces to IDs that exist in `design.md` or the constitution.

## 2. Drift

No findings.

- Section order and priority agree in `design.md` section 6 and `direction.md` section 8: Header (P1), Hero with sample recipe card (P1), The box (P1), How it works (P2), Pricing (P3), Questions (P3), Footer (P3).
- Components and states exist in both: the box empty, two error messages, success, disabled and field states; question open and closed.
- Copy and numbers agree: one h1; three steps; two plans ($0 and $4/month, marked sample content); four questions; 3-card demo limit; 25-recipe free limit.
- `tokens.css` matches `direction.md` value for value: 58 tokens defined, 58 listed in the direction token map, 0 unused, 0 undefined in the planned usage (58 of 58 mapped in the token map).
- No token appears in `direction.md` without a value in `tokens.css`.
- Font sources exist: `after/fonts/fraunces-700.woff2`, `after/fonts/public-sans-400.woff2`, `after/fonts/public-sans-600.woff2`, documented in `FONTS.md`.

## 3. Constitution

No findings.

- The gate in `direction.md` section 11 lists all 24 rules: C-001 to C-004, A-001 to A-008, S-01 to S-12. Every rule is Pass with evidence; the Violations table is "None."
- Core principles C-001 to C-004 are honored by tokens and layout: real recipe card in the hero, paper palette with one accent, left-aligned text with a 36rem measure, two font families.
- No slop rule S-01 to S-12 is at risk: solid background hero, ruled numbered list instead of icon cards, no stat row, no emoji, no centered text, no backdrop blur, two families, plain ink wordmark, no filler phrases, HTML recipe card instead of art, custom palette, rule-topped kicker instead of a pill.

## 4. Vague words

No findings.

- Scanned both files for: modern, clean, sleek, minimal, airy, bold, striking, elegant, beautiful, stylish, polished, delightful, balanced, dynamic, vibrant, seamless, intuitive, engaging, effortless, state-of-the-art, cutting-edge, user-friendly, world-class, next-level, unlock the power, elevate, revolutionize.
- Zero matches in `design.md`.
- `direction.md` contains the string "bold" only inside the token name `--weight-bold`, whose value is 700. It is a named token with a number, not an adjective.

## 5. Missing states

No findings.

- Dynamic part: the box form and list. States present in `design.md` (ST-001 to ST-007), `direction.md` (section 9 component tables) and `tasks.md` (T-006, T-007, T-008): empty, error (empty submit, short input), success, disabled at 3 cards, field placeholder/hover/focus-visible/invalid, loading n/a with reason.
- Interactive components have hover, focus-visible and active rules (buttons, links, wordmark, input, question rows); disabled is defined for `.button`.
- Questions (ST-008) have closed and open states with the +/− marker.

## 6. Contrast

No findings. WCAG 2.1 ratios recomputed from the hex values in `tokens.css`:

| Pair | Ratio | Floor | Result |
|------|-------|-------|--------|
| text / bg | 14.84:1 | 4.5 | Pass |
| text / surface | 16.44:1 | 4.5 | Pass |
| text / surface-2 | 12.87:1 | 4.5 | Pass |
| text-muted / bg | 6.83:1 | 4.5 | Pass |
| text-muted / surface | 7.56:1 | 4.5 | Pass |
| text-muted / surface-2 | 5.92:1 | 4.5 | Pass |
| accent / bg | 5.54:1 | 4.5 | Pass |
| accent / surface | 6.14:1 | 4.5 | Pass |
| accent / surface-2 | 4.81:1 | 4.5 | Pass (lowest text pair) |
| accent-ink / accent | 6.01:1 | 4.5 | Pass |
| accent-ink / accent-hover | 8.51:1 | 4.5 | Pass |
| accent-ink / accent-active | 10.92:1 | 4.5 | Pass |
| success / surface | 7.77:1 | 4.5 | Pass |
| danger / surface | 7.80:1 | 4.5 | Pass |
| focus / bg | 7.57:1 | 3.0 (UI) | Pass |
| focus / surface | 8.39:1 | 3.0 (UI) | Pass |
| focus / surface-2 | 6.56:1 | 3.0 (UI) | Pass |
| text / border (ghost pressed fill) | 9.20:1 | 4.5 | Pass |

- `text-muted` on `--color-border` is 4.23:1, but that pair is never used for text; `--color-border` is a divider and pressed-fill color only.
- Lowest text pair anywhere: `--color-accent` on `--color-surface-2` at 4.81:1 (13px uppercase labels on tinted cards).

---

Counts: **CRITICAL 0 | HIGH 0 | MEDIUM 0 | LOW 0**.
Verdict: **ready for implement**. No files were changed by this analysis.
