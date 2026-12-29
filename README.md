# Design Kit

**A Spec Kit-style toolkit for frontend design that beats AI slop.** Write the design spec before the code, lock it into tokens, then build and grade the page against real browser measurements.

Design Kit copies the machine of [GitHub Spec Kit](https://github.com/github/spec-kit) and swaps the software spec for a design spec. One small CLI drops templates, a folder helper and nine agent commands into your repo. The commands walk one page at a time from a written brief to exact tokens to code, and end with a review that fails on two families of concrete slop rules and a positive bar to clear: one named idea, and the product shown doing its job.

Python standard library only. No runtime dependencies. MIT license. Works with Claude Code, Cursor and Codex.

## The flow

```
design.md -> clarify -> direction.md + tokens.css -> tasks.md -> checklist.md -> implement -> review.md
```

Implementation never starts without `direction.md` and `tokens.css`. If the review finds a CRITICAL or HIGH problem, the agent fixes and re-reviews until it passes.

## Install

v0.2 is not on PyPI yet. Install from the repo:

```sh
git clone https://github.com/Nom-nom-hub/design-kit.git
cd design-kit
pipx install .        # or: pip install -e .
designkit --version
```

## Quick start

```sh
designkit init my-app                 # new folder, Claude Code commands (default)
designkit init --here --agent cursor  # add to an existing repo
designkit init my-app --agent all     # Claude Code + Cursor + Codex
```

`designkit init` creates:

- `.designkit/memory/constitution.md` (a draft to fill in) and `.designkit/templates/` (constitution, design, direction, tasks, checklist, review, starter `tokens.css`).
- `.designkit/scripts/new_design.py`, which makes the next `designs/NNN-slug/` folder with `design.md` from the template and prints its path.
- The nine command files for the chosen agent:

| Agent | `--agent` | Command files |
| --- | --- | --- |
| Claude Code | `claude` (default) | `.claude/commands/designkit.<name>.md` |
| Cursor | `cursor` | `.cursor/commands/designkit.<name>.md` |
| Codex | `codex` | `.agents/skills/designkit-<name>/SKILL.md` |

`--all` writes all three. Existing files are never overwritten: `init` skips them and prints `skip ... (already exists, not changed)`.

Codex note: current Codex loads custom commands as skills from `.agents/skills/`, not from `.codex/prompts/` (checked with `@openai/codex` 0.180.0).

Then start a design and run the commands in your agent:

```sh
python3 .designkit/scripts/new_design.py "Pricing page"   # prints designs/001-pricing-page
```

`/designkit.constitution` -> `/designkit.design` -> `/designkit.clarify` -> `/designkit.direction` -> `/designkit.tasks` -> `/designkit.analyze` -> `/designkit.checklist` -> `/designkit.implement` -> `/designkit.review`. Cursor uses the same `/designkit.<name>` names; Codex picks up the skills by their descriptions.

## The nine commands

Every command file states what it reads, what it writes, hard rules and "Done When".

| Command | What it reads | What it writes |
| --- | --- | --- |
| `constitution` | `.designkit/memory/constitution.md`, the constitution template, real project facts, owner answers | `.designkit/memory/constitution.md` (versioned: semantic version, ratified date, last amended date) |
| `design` | ratified constitution, design template, owner brief, 2-3 real reference sites | `designs/NNN-slug/design.md` (IDs `VR-###`, `CP-###`, `IX-###`, `ST-###`, priorities P1-P3, measurable checks) |
| `clarify` | `design.md`, constitution, earlier answers | `design.md` only: answers in place plus a Clarifications log (up to 5 questions, one at a time) |
| `direction` | ratified constitution, clarified `design.md`, direction template and token starter | `designs/NNN-slug/direction.md` and `designs/NNN-slug/tokens.css` (named idea sentence, exact values, all component states, constitution check gate) |
| `tasks` | `design.md`, `direction.md`, `tokens.css`, constitution, tasks template | `designs/NNN-slug/tasks.md` (priority order, `[P]` markers, requirement IDs, coverage table) |
| `analyze` | constitution, `design.md`, `direction.md`, `tokens.css`, `tasks.md`, optional `checklist.md` | Nothing. Strictly read-only: prints a CRITICAL / HIGH / MEDIUM / LOW report |
| `checklist` | `design.md`, `direction.md`, `tokens.css`, `tasks.md`, constitution, checklist template | `designs/NNN-slug/checklist.md` (yes/no owner questions, each traced to an ID) |
| `implement` | constitution, `design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md` | App files, built from `tokens.css` only; ticks `tasks.md` phase by phase |
| `review` | constitution, the design folder files, review template, the running page | `review.md` (bar-to-clear answers, measured checks, slop table, findings) and `review-360.png` + `review-1440.png`; on FAIL, fixes and a full re-review |

## What `init` puts in your repo

```
my-app/
├── .designkit/
│   ├── memory/constitution.md
│   ├── scripts/new_design.py
│   └── templates/
│       ├── constitution-template.md
│       ├── design-template.md
│       ├── direction-template.md
│       ├── tasks-template.md
│       ├── checklist-template.md
│       ├── review-template.md
│       └── tokens.css
├── .claude/commands/designkit.<name>.md        # --agent claude (default)
├── .cursor/commands/designkit.<name>.md        # --agent cursor
├── .agents/skills/designkit-<name>/SKILL.md    # --agent codex
└── designs/
    └── 001-pricing-page/
        ├── design.md
        ├── direction.md
        ├── tokens.css
        ├── tasks.md
        ├── checklist.md
        ├── review.md
        ├── review-360.png
        └── review-1440.png
```

## The slop list

The slop rules live in the constitution template as `S-01` to `S-18`: concrete MUST NOT rules in two families, each with a short "What it looks like" line so an agent can spot it. The `review` command cites the rule numbers, and any hit is CRITICAL.

**Family 1, the loud AI defaults (`S-01` to `S-12`):**

| Rule | Must not ship |
| --- | --- |
| `S-01` | A purple or blue gradient hero |
| `S-02` | Three icon cards in a row |
| `S-03` | Fake stat cards |
| `S-04` | Emoji in section headings, buttons or titles |
| `S-05` | Everything centered |
| `S-06` | Glass blur panels |
| `S-07` | Inter as the only font on the page |
| `S-08` | Gradient logo wordmarks |
| `S-09` | Filler copy such as "unlock the power of", "take it to the next level" or "revolutionize" |
| `S-10` | Generic stock hero art |
| `S-11` | The default Tailwind indigo/violet + slate palette, unchanged |
| `S-12` | A pill badge eyebrow above the title |

**Family 2, the "tasteful" defaults (`S-13` to `S-18`):** what a page lands on when it dodges family 1 and has no idea of its own. This is the family that the v0.1 Paper Spoon after page tripped: it passed `S-01` to `S-12` with 0 findings and still failed every rule below (see the [changelog](CHANGELOG.md)).

| Rule | Must not ship | What it looks like |
| --- | --- | --- |
| `S-13` | The cream + terracotta "warm" default palette | Cream/off-white/beige background plus rust/terracotta/burnt-orange accent, both as computed HSL ranges |
| `S-14` | An oversized editorial serif hero with no visual anchor | h1 at 56px+ in a serif family on a flat background, first 800px has no image, illustration or product UI control |
| `S-15` | A product landing page that never shows the product working | Only copy; no rendered product screen, UI mock or live demo doing the product's main job in the first two viewports |
| `S-16` | An entire look made of words and rules | 0 images, 0 drawn illustrations, 0 rendered product UI, 0 texture layers, 0 keyframe animations |
| `S-17` | A numbered 1-2-3 "how it works" list as the main proof | "How it works" / "Three steps" section with exactly 3 numbered plain items and no product UI inside |
| `S-18` | Two pricing cards side by side as the pricing section | Exactly 2 plan cards in one row, each with a price, a short list and its own button |

## The bar to clear

The slop list says what a page must not look like. The constitution also carries a positive gate, `B-001` to `B-003`:

- `B-001`: every screen has ONE named idea, written in `direction.md` section 1 as one sentence a stranger could repeat: "The page that ...".
- `B-002`: the screen shows the product doing its job, with a rendered UI, product output or live demo in the first viewport (or right after the copy on phone).
- `B-003`: `review.md` answers two questions with visible evidence: "What is the one thing you remember?" and "Where does the page show the product doing its job?". An empty answer, a restatement of the brief, or a mood word alone ("clean", "warm", "modern", "editorial", ...) is a CRITICAL fail.

A page that is only safe, warm and well-spaced fails this gate even when it passes every slop rule.

The constitution also sets accessibility floors (`A-001` to `A-008`): 4.5:1 body contrast, 3:1 large text, 44x44px tap targets, no sideways scroll at 360px, readable at 200% zoom, visible focus, no meaning by color alone.

## Demo: Paper Spoon, before and after

[`examples/potluck`](examples/potluck/README.md) is one small static landing page (no build step) for **Paper Spoon**, a fictional family recipe box. The "before" page is a deliberately sloppy AI-style landing page. The "after" page is the same product built through the whole flow, now in its round 2 form: the **index-card workbench**.

| Before (sloppy) | After (Design Kit flow, round 2) |
| --- | --- |
| ![Paper Spoon before page at 1440px](examples/potluck/before/screenshots/before-1440.png) | ![Paper Spoon after page at 1440px](examples/potluck/designs/001-potluck-landing/review-1440.png) |

360px screenshots: [before](examples/potluck/before/screenshots/before-360.png), [after](examples/potluck/designs/001-potluck-landing/review-360.png).

The after build is a full run of the flow: [design.md](examples/potluck/designs/001-potluck-landing/design.md) -> [direction.md](examples/potluck/designs/001-potluck-landing/direction.md) + [tokens.css](examples/potluck/designs/001-potluck-landing/tokens.css) -> [tasks.md](examples/potluck/designs/001-potluck-landing/tasks.md) -> [checklist.md](examples/potluck/designs/001-potluck-landing/checklist.md) -> implement -> [review.md](examples/potluck/designs/001-potluck-landing/review.md), plus the [analyze report](examples/potluck/designs/001-potluck-landing/analyze-report.md) and the demo [constitution](examples/potluck/.designkit/memory/constitution.md) (v2.0.0).

**The one named idea (`B-001`):** *the page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.*

- Hero (cobalt band): the scanned "Sunday Sauce" card from Grandma Rose sits beside the typed copy; the yellow fix chip reads "Tap to fix “1 tbs” → “1 tbsp”" and tapping it changes the typed word, the status and the chip while the scan stays as written.
- Cook mode (butter yellow band): a phone mock with four tappable steps, live progress text and a progress bar.
- The box (paper band): a self-made recipe-box SVG illustration with credit, and a working form with empty, error, success and disabled states.
- Price (ink band): one price sentence and one button. No plan cards, no 1-2-3 list.

Measured in real Chromium 161.0.8219.4 (`examples/potluck/after/measurements.json`):

| Check | Before | After (round 2) |
| --- | --- | --- |
| Horizontal overflow at 360px | 904px vs 360 (fail) | none (360 vs 360) |
| Text contrast, lowest | 1:1, 27 of 63 fail | 5.71:1, 0 of 73 fail (+1 placeholder) |
| Tap targets under 44x44 at 360px | 14 of 15 fail | 0 of 19 fail, smallest 57x44 |
| 200% zoom at 1440px | 7 text elements off-screen (fail) | pass, 0 clipped, 0 off-screen |
| Console errors | 2 | 0 |
| Fonts | Inter only | Anton, Space Grotesk, Caveat, IBM Plex Mono |
| Slop rules | S-01 to S-12: 12 of 12 fail | S-01 to S-18: 0 findings |
| Bar `B-001` to `B-003` | no named idea, no product shown (fail) | answered with selectors and measured states (pass) |
| Working product UI | none | fix chip (`1 tbs` to `1 tbsp`), 4 cook steps (2 taps to 50%), box form |

- Before review: **FAIL** (19 critical, 3 high), every finding citing a rule in [before/review.md](examples/potluck/before/review.md).
- After review: **PASS** (0 critical, 0 high, 0 medium, 0 low, 0 slop findings under `S-01` to `S-18`, both bar questions answered) in [review.md](examples/potluck/designs/001-potluck-landing/review.md).
- Honesty: the v0.1 after page (cream `#F6F0E2` + rust `#B0331A`, Fraunces hero, all text, 1-2-3 steps, two price cards) passed the old gate and now fails `S-13` to `S-18` and `B-001` to `B-003`. Its regrade table is in the [changelog](CHANGELOG.md#v01-output-now-fails-under-the-expanded-slop-list), and the page itself stays in git history at `131c2e7`.

## Status

v0.2.0. Honest notes:

- What is tested: the CLI and installed files (27 unit tests, `python3 -m unittest discover -s tests` from a clone: clean-folder init, every `--agent` value, `--all`, overwrite refusal, helper numbering, both slop families and the bar-to-clear rules in the templates and commands), and the demo (measured in real Chromium by `verify.mjs`, both locally and in GitHub Actions).
- What is not tested: the nine commands have been run on the Paper Spoon demo only. They are untested in real third-party projects, and the demo's flow files and reviews were written in a walkthrough by the owner, not by an independent user.
- Not in v0.2: a Design Kit website, editor extensions, a hook system, a web UI, and a PyPI release.

## License

MIT, copyright 2026 Teck. See [LICENSE](LICENSE).
