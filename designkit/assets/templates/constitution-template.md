# Design Constitution

> Version: 0.1.0 (draft) | Ratified: [not yet] | Last amended: [not yet]
> Status: DRAFT. Run `/designkit.constitution` once to fill this in and ratify it as 1.0.0.
> This file holds the project's look rules. `design`, `direction`, `analyze`, `implement` and `review` read it. `review` grades every page against it.

## How this file changes

- Rules have stable IDs: `C-###` core principles, `A-###` accessibility floors, `S-###` slop list. Do not renumber existing IDs.
- Each rule uses MUST, MUST NOT, or SHOULD. A MUST is graded in the constitution check gate in `direction.md` and in `review.md`.
- Version uses semantic versioning: MAJOR = a rule is removed or reversed; MINOR = a rule is added; PATCH = wording only.
- First ratification is 1.0.0. Every change updates **Last amended**, bumps **Version**, and adds a row to the Amendment log.
- Rules must be checkable. No "modern", "clean", "sleek" or "beautiful" without a number or a test.
- The baseline slop rules S-01 to S-12 must stay. Add project-specific rules as S-13, S-14, ...

## 1. Core principles

<!-- DRAFT: replace these three placeholders with the project's real principles.
     Each needs an ID and a MUST or MUST NOT an agent can check.
     Example shape: "C-001 MUST show the product's real content in the first viewport; no abstract art in place of the product."
     Keep 3 to 5 rules. -->

- `C-001` MUST [Replace: the one thing this product's look always does].
- `C-002` MUST NOT [Replace: the one thing this product's look never does].
- `C-003` MUST [Replace: how the main action stands out on every screen].

## 2. Design defaults

<!-- DRAFT: replace the bracketed parts with real values during `/designkit.constitution`.
     `direction.md` must use these or justify a deviation. -->

- Color: [Replace: base surface, text, accent, and one rule, e.g. "one accent color, used only for the primary action and focus"]. No pure #000000 or #FFFFFF unless justified.
- Type: [Replace: display family style and body family style, e.g. "one display face and one text face, never one family for the whole page; body text at least 17px"].
- Spacing: [Replace: base unit and rhythm, e.g. "4px base; sections separated by at least 64px on desktop and 48px on phone"].
- Motion: [Replace: e.g. "120-400ms, ease-out, no loops, no parallax; honor prefers-reduced-motion"].

## 3. Accessibility floors

These are fixed minimums. `direction.md` and `review.md` must not go below them without an approved violation in the constitution check gate.

- `A-001` MUST: Body text contrast is at least 4.5:1 against its background. Text at 24px+ (or 19px+ bold) is at least 3:1. Placeholder text and text on images count.
- `A-002` MUST: No horizontal scrolling at 360px wide or at 1440px wide.
- `A-003` MUST: Every button, nav link, form control and standalone link has a hit area of at least 44x44 CSS px at 360px wide. Inline links inside a sentence are exempt from height, not from contrast.
- `A-004` MUST: Text stays readable at 200% zoom. Nothing is clipped, hidden behind another element, or cut off.
- `A-005` MUST: Every interactive control shows a visible focus indicator on keyboard focus: at least 2px outline, at least 3:1 contrast against the adjacent background, and never `outline: none` without a replacement.
- `A-006` MUST: Every page has one `h1`, a logical heading order, landmarks (`header`, `main`, `footer`), and every control has an accessible name.
- `A-007` MUST: `prefers-reduced-motion: reduce` turns off non-essential motion.
- `A-008` MUST: Every dynamic part shows a designed empty state and error state; loading and disabled states exist where they can occur.

## 4. The slop list

<!-- These patterns make a site look like generic AI output.
     `review` checks every rule and cites the rule number. A FAIL here is CRITICAL unless it appears in the approved violations table of direction.md. -->

| ID | Rule | What it looks like (so an agent can spot it) |
|----|------|----------------------------------------------|
| S-01 | MUST NOT use a purple or blue gradient hero. | The first screen has `linear-gradient(...)` in indigo, violet, purple or blue (for example `#667eea -> #764ba2` or `#6366f1 -> #2563eb`), often with white centered text. Check computed `background-image` on the hero. |
| S-02 | MUST NOT use three icon cards in a row. | Exactly three equal cards side by side, each with a small icon or emoji, a two-word title and a three-line blurb, in a 3-column grid. |
| S-03 | MUST NOT use fake stat cards. | Big numbers with labels like "10,000+ users", "4.9/5 rating", "99.9% uptime" in a row. If the number is not real and sourced, it is slop. |
| S-04 | MUST NOT use emoji in section headings, buttons or titles. | "✨ Features", "🚀 How it works", "💰 Pricing", "🎉 Get started". Any emoji or sparkle glyph in a heading or control. |
| S-05 | MUST NOT center everything. | Hero headline, subcopy, section headings, cards and body copy all use `text-align: center` down the whole page. |
| S-06 | MUST NOT use glass blur panels. | `backdrop-filter: blur(...)` or translucent white cards over gradients or photos ("frosted glass"), often `rgba(255,255,255,0.1)` with a light border. |
| S-07 | MUST NOT use Inter as the only font on the page. | Every visible element resolves to Inter (or the same single sans family) for headings and body. One family for the whole page is the tell. |
| S-08 | MUST NOT use gradient logo wordmarks. | The brand name is text with a gradient fill (`background-clip: text` plus a gradient) or a generic gradient blob mark. |
| S-09 | MUST NOT use filler copy. | Phrases like "unlock the power of", "take it to the next level", "revolutionize", "seamlessly", "elevate", "empower your", "supercharge", "game-changer", "cutting-edge", "AI-powered" used as the promise. Copy must say what the product does. |
| S-10 | MUST NOT use generic stock hero art. | Abstract gradient blobs, rockets, floating 3D shapes, generic undraw-style illustration, or a handshake/laptop stock photo next to the headline. |
| S-11 | MUST NOT ship the default Tailwind indigo/violet + slate palette unchanged. | `#6366f1`, `#8b5cf6`, `#4f46e5` accents with `#0f172a` / `#64748b` / `#e2e8f0` neutrals, unchanged from the framework defaults. |
| S-12 | MUST NOT use a pill badge eyebrow above the title. | A rounded-full capsule above the H1 that says "New", "Introducing" or "AI-powered", or has a sparkle or emoji, usually with a gradient border or tinted background. |

## 5. Amendment log

| Version | Date | Change | By |
|---------|------|--------|----|
| 0.1.0 | [YYYY-MM-DD] | Draft created by `designkit init`. | Design Kit |
