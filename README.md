# Design Kit

**A Spec Kit-style toolkit for frontend design that beats AI slop.** Write the design spec before the code, lock it into tokens, then build and grade the page against real browser measurements.

Design Kit copies the machine of [GitHub Spec Kit](https://github.com/github/spec-kit) and swaps the software spec for a design spec. One small CLI drops templates, a folder helper and nine agent commands into your repo. The commands walk one page at a time from a written brief to exact tokens to code, and end with a review that fails on a short list of concrete slop rules.

Python standard library only. No runtime dependencies. MIT license. Works with Claude Code, Cursor and Codex.

## The flow

```
design.md -> clarify -> direction.md + tokens.css -> tasks.md -> checklist.md -> implement -> review.md
```

Implementation never starts without `direction.md` and `tokens.css`. If the review finds a CRITICAL or HIGH problem, the agent fixes and re-reviews until it passes.

## Install

v0.1 is not on PyPI yet. Install from the repo:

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
| `direction` | ratified constitution, clarified `design.md`, direction template and token starter | `designs/NNN-slug/direction.md` and `designs/NNN-slug/tokens.css` (exact values, all component states, constitution check gate) |
| `tasks` | `design.md`, `direction.md`, `tokens.css`, constitution, tasks template | `designs/NNN-slug/tasks.md` (priority order, `[P]` markers, requirement IDs, coverage table) |
| `analyze` | constitution, `design.md`, `direction.md`, `tokens.css`, `tasks.md`, optional `checklist.md` | Nothing. Strictly read-only: prints a CRITICAL / HIGH / MEDIUM / LOW report |
| `checklist` | `design.md`, `direction.md`, `tokens.css`, `tasks.md`, constitution, checklist template | `designs/NNN-slug/checklist.md` (yes/no owner questions, each traced to an ID) |
| `implement` | constitution, `design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md` | App files, built from `tokens.css` only; ticks `tasks.md` phase by phase |
| `review` | constitution, the design folder files, review template, the running page | `review.md` and `review-360.png` + `review-1440.png`; on FAIL, fixes and a full re-review |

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

The slop rules live in the constitution template as `S-01` to `S-12`: concrete MUST NOT rules, each with a short "What it looks like" line so an agent can spot it. The `review` command cites the rule numbers, and any hit is CRITICAL.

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

The constitution also sets accessibility floors (`A-001` to `A-008`): 4.5:1 body contrast, 3:1 large text, 44x44px tap targets, no sideways scroll at 360px, readable at 200% zoom, visible focus, no meaning by color alone.

## Demo: Paper Spoon, before and after

[`examples/potluck`](examples/potluck/README.md) is one small static landing page (no build step) for **Paper Spoon**, a fictional family recipe box. The "before" page is a deliberately sloppy AI-style landing page. The "after" page is the same product built through the whole flow.

| Before (sloppy) | After (Design Kit flow) |
| --- | --- |
| ![Paper Spoon before page at 1440px](examples/potluck/before/screenshots/before-1440.png) | ![Paper Spoon after page at 1440px](examples/potluck/designs/001-potluck-landing/review-1440.png) |

360px screenshots: [before](examples/potluck/before/screenshots/before-360.png), [after](examples/potluck/designs/001-potluck-landing/review-360.png).

The after build is a full run of the flow: [design.md](examples/potluck/designs/001-potluck-landing/design.md) -> [direction.md](examples/potluck/designs/001-potluck-landing/direction.md) + [tokens.css](examples/potluck/designs/001-potluck-landing/tokens.css) -> [tasks.md](examples/potluck/designs/001-potluck-landing/tasks.md) -> [checklist.md](examples/potluck/designs/001-potluck-landing/checklist.md) -> implement -> [review.md](examples/potluck/designs/001-potluck-landing/review.md), plus the [analyze report](examples/potluck/designs/001-potluck-landing/analyze-report.md) and the demo [constitution](examples/potluck/.designkit/memory/constitution.md). 39 requirement IDs, 58 tokens (all used), 17 tasks, 21 checklist items.

- Before review: **FAIL** (19 critical, 3 high), every finding citing a rule in [before/review.md](examples/potluck/before/review.md).
- After review: **PASS** (0 critical, 0 high, 0 medium, 0 low) in [review.md](examples/potluck/designs/001-potluck-landing/review.md).

Measured in real Chromium (Playwright 1.66.1, Chromium 161.0.8219.4, DPR 1, 360x800 and 1440x800):

| Check | Before | After |
| --- | --- | --- |
| Sideways scroll at 360px | `scrollWidth` 904 vs 360 | 360 vs 360, none |
| Contrast, lowest ratio | 1:1; 27 of 63 text nodes fail | 4.81:1; 0 of 76 fail (placeholder passes at 7.56:1) |
| Tap targets under 44x44 | 14 of 15 fail at 360 (smallest 58x27.5); 15 of 15 at 1440 | 0 of 19; smallest 74x44 |
| 200% zoom at 1440px | `scrollWidth` 1808, 7 text nodes off-screen | layout 720, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console and request errors | 2 (missing `js/app.js`) | 0 |
| Fonts in use | Inter only | Fraunces + Public Sans |
| Slop signals (`S-01` to `S-12`) | 12 of 12 rules hit: 6 gradients, 3 three-item rows, 3 fake stat cards, 10 emoji, 35/35 centered blocks, 2 backdrop blurs, 1 gradient wordmark, 9 filler hits, 10 default palette hits, 10 pills | 0: the 5 large numbers are step ordinals and plan prices; 50/50 text blocks left-aligned |
| Empty / error / success / disabled states | none exist | all four reached (`#recipe-form`) |

Raw numbers: [`before/measurements.json`](examples/potluck/before/measurements.json) and [`after/measurements.json`](examples/potluck/after/measurements.json). To re-run:

```sh
cd examples/potluck
npm install
npx playwright install chromium
npm run verify:before
npm run verify:after
```

[`.github/workflows/demo-verify.yml`](.github/workflows/demo-verify.yml) runs the same two commands on demo changes outside `main` and on manual dispatch, then commits refreshed screenshots, `measurements.json` and self-hosted fonts (from pinned Fontsource npm packages) as Teck. That workflow produced the screenshots and numbers in the repo.

## Status

v0.1. Honest notes:

- What is tested: the CLI and installed files (24 unit tests, `python3 -m unittest discover -s tests` from a clone: clean-folder init, every `--agent` value, `--all`, overwrite refusal, helper numbering), and the demo (measured in real Chromium by `verify.mjs`, both locally and in GitHub Actions).
- What is not tested: the nine commands have been run on the Paper Spoon demo only. They are untested in real third-party projects, and the demo's flow files and reviews were written in a walkthrough by the owner, not by an independent user.
- Not in v0.1: a Design Kit website, editor extensions, a hook system, a web UI, and a PyPI release.

## License

MIT, copyright 2026 Teck. See [LICENSE](LICENSE).
