# Design Kit

**A Spec Kit-style toolkit for frontend design that beats AI slop.** Write the design spec before the code, lock it into tokens, then build and grade the page or app screen against real browser measurements.

Design Kit copies the machine of [GitHub Spec Kit](https://github.com/github/spec-kit) and swaps the software spec for a design spec. One small CLI drops templates, a folder helper and nine agent commands into your repo. The commands walk one page or app screen at a time from a written brief to exact tokens to code, and end with a review that fails on **three families of concrete slop rules** (`S-01` to `S-24`) and a positive bar to clear: one named idea, the product shown doing its job, two named real references, and a real copy pass.

Python standard library only. No runtime dependencies. MIT license. One data-driven table covers 40 coding agents plus a generic one-file mode, and Claude Code is the default.

## The flow

```
design.md -> clarify -> direction.md + tokens.css -> tasks.md -> checklist.md -> implement -> review.md
```

Implementation never starts without `direction.md` and `tokens.css`. If the review finds a CRITICAL or HIGH problem, the agent fixes and re-reviews until it passes.

## Install

GitHub is the install path. No account is needed. Install straight from the repository:

```sh
uv tool install git+https://github.com/Nom-nom-hub/design-kit
designkit --version               # designkit 0.4.0
```

The same install with pipx:

```sh
pipx install git+https://github.com/Nom-nom-hub/design-kit
```

Or download the wheel from the release page, [v0.4.0](https://github.com/Nom-nom-hub/design-kit/releases/tag/v0.4.0), save it in a folder, and install that file:

```sh
pip install designkit_cli-0.4.0-py3-none-any.whl     # or: uv tool install designkit_cli-0.4.0-py3-none-any.whl
```

To install the tagged release from the repository, add the tag to the URL: `uv tool install "git+https://github.com/Nom-nom-hub/design-kit@v0.4.0"`.

## Quick start

```sh
designkit init my-app                 # new folder, Claude Code commands (default)
designkit init --here --agent cursor  # add to an existing repo
designkit init my-app --agent all     # every supported agent and generic
designkit agents                      # list keys, folders and invocations
```

`designkit init` creates:

- `.designkit/memory/constitution.md` (a draft to fill in) and `.designkit/templates/` (constitution, design, direction, tasks, checklist, review, starter `tokens.css`).
- `.designkit/scripts/new_design.py`, which makes the next `designs/NNN-slug/` folder with `design.md` from the template and prints its path.
- The nine command files for the chosen agent. The full table is under [Supported agents](#supported-agents); `designkit agents` prints the same table.

`--agent all` writes every supported agent and generic (334 files); `--agent generic` writes only `.designkit/COMMANDS.md`. Existing files are never overwritten: `init` skips them and prints `skip ... (already exists, not changed)`.

Codex note: current Codex loads custom commands as skills from `.agents/skills/`, not from `.codex/prompts/` (checked with `@openai/codex` 0.180.0).

Then start a design and run the commands in your agent:

```sh
python3 .designkit/scripts/new_design.py "Pricing page"   # prints designs/001-pricing-page
```

`/designkit.constitution` -> `/designkit.design` -> `/designkit.clarify` -> `/designkit.direction` -> `/designkit.tasks` -> `/designkit.analyze` -> `/designkit.checklist` -> `/designkit.implement` -> `/designkit.review`. Cursor uses the same `/designkit.<name>` names. Codex skills are invoked as `$designkit-<name>`; the Invocation column below gives each agent's form.

## Supported agents

`designkit agents` prints this table, one line per key: the key, the folder and file the agent reads, and the invocation syntax. Replace `<name>` with a command name, for example `design` or `review`.

| Key | Agent | Folder and file | Invocation |
| --- | --- | --- | --- |
| `claude` | Claude Code | `.claude/commands/designkit.<name>.md` | `/designkit.<name>` |
| `codex` | Codex CLI | `.agents/skills/designkit-<name>/SKILL.md` | `$designkit-<name>` |
| `cursor` | Cursor | `.cursor/commands/designkit.<name>.md` | `/designkit.<name>` |
| `amp` | Amp | `.agents/commands/designkit.<name>.md` | `/designkit.<name>` |
| `antigravity` | Antigravity | `.agents/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `alquimia` | Alquimia AI | `.alquimia/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `auggie` | Auggie CLI | `.augment/commands/designkit.<name>.md` | `/designkit.<name>` |
| `bob` | IBM Bob | `.bob/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `cline` | Cline | `.clinerules/workflows/designkit-<name>.md` | `/designkit-<name>` |
| `codebuddy` | CodeBuddy | `.codebuddy/commands/designkit.<name>.md` | `/designkit.<name>` |
| `command-code` | Command Code | `.commandcode/skills/designkit-<name>/SKILL.md` | `$designkit-<name>` |
| `copilot` | GitHub Copilot | `.github/prompts/designkit.<name>.prompt.md` | `/designkit.<name>` |
| `devin` | Devin for Terminal | `.devin/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `docker-agent` | Docker Agent | `.agents/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `droid` | Factory Droid | `.factory/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `dsh` | DeepSeek Harness | `.dsh/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `firebender` | Firebender | `.firebender/commands/designkit.<name>.mdc` | `/designkit.<name>` |
| `forge` | Forge | `.forge/commands/designkit.<name>.md` | `/designkit-<name>` |
| `gemini` | Gemini CLI | `.gemini/commands/designkit.<name>.toml` | `/designkit.<name>` |
| `goose` | Goose | `.goose/recipes/designkit.<name>.yaml` | `goose run --recipe .goose/recipes/designkit.<name>.yaml` |
| `grok` | Grok Build | `.grok/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `junie` | Junie | `.junie/commands/designkit-<name>.md` | `/designkit-<name>` |
| `kilocode` | Kilo Code | `.kilo/commands/designkit.<name>.md` | `/designkit.<name>` |
| `kimi` | Kimi Code | `.kimi-code/skills/designkit-<name>/SKILL.md` | `/skill:designkit-<name>` |
| `kiro` | Kiro CLI | `.kiro/prompts/designkit.<name>.md` | `/designkit.<name>` |
| `lingma` | Lingma | `.lingma/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `mcode` | MiniMax Code | `.minimax/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `muse` | Muse Code | `.agents/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `omp` | Oh My Pi | `.omp/commands/designkit.<name>.md` | `/designkit.<name>` |
| `opencode` | opencode | `.opencode/commands/designkit.<name>.md` | `/designkit.<name>` |
| `pi` | Pi Coding Agent | `.pi/prompts/designkit.<name>.md` | `/designkit.<name>` |
| `qodercli` | Qoder CLI | `.qoder/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `qwen` | Qwen Code | `.qwen/commands/designkit.<name>.md` | `/designkit.<name>` |
| `rovodev` | RovoDev ACLI | `.rovodev/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `shai` | SHAI | `.shai/commands/designkit.<name>.md` | `/designkit.<name>` |
| `tabnine` | Tabnine CLI | `.tabnine/agent/commands/designkit.<name>.toml` | `/designkit.<name>` |
| `trae` | Trae | `.trae/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `vibe` | Mistral Vibe | `.vibe/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `zcode` | ZCode | `.zcode/skills/designkit-<name>/SKILL.md` | `$designkit-<name>` |
| `zed` | Zed | `.agents/skills/designkit-<name>/SKILL.md` | `/designkit-<name>` |
| `generic` | Any other agent | `.designkit/COMMANDS.md` | `ask your agent to run <name> from .designkit/COMMANDS.md` |

`--agent all` writes all 40 agents and generic: 334 files (9 shared files, 325 command files), with shared folders such as `.agents/skills/` written once.

### How this table was checked

- Folders, file names and invocation prefixes were checked against Spec Kit's integration source (`github/spec-kit`, commit `571736d35db0f0611f2faf90bc0703f2eb632670`, 2026-12-22) on **2026-12-30**. Design Kit uses the same shapes with its own text and nine `designkit.*` command names; no Spec Kit code, wording or command names were copied.
- Formats: 12 agents write Markdown with description frontmatter (`claude`, `amp`, `auggie`, `codebuddy`, `firebender`, `kilocode`, `kiro`, `omp`, `opencode`, `pi`, `qwen`, `shai`); `cursor` plain Markdown; `cline`, `forge`, `junie` Markdown with name and description frontmatter; `copilot` `.github/prompts/designkit.<name>.prompt.md` prompt files; `codex` and 19 more agents `SKILL.md` with name and description frontmatter; `gemini` and `tabnine` TOML with description and prompt; `goose` a Goose YAML recipe; `generic` one plain `COMMANDS.md`.
- Keys follow Spec Kit's keys except `antigravity` (Spec Kit `agy`), `cursor` (`cursor-agent`) and `kiro` (`kiro-cli`). The source key for every row is in `designkit/integrations.py`.
- `claude`, `cursor` and `codex` keep the folders earlier rounds shipped, so current projects and tests do not change. Spec Kit's current source writes Claude Code and Cursor skills under `.claude/skills/` and `.cursor/skills/`; Design Kit keeps its tested command folders instead of moving files.
- Not in the table: `hermes` (Spec Kit writes to `~/.hermes/skills` in the user's home folder, outside the project), `none` (no command files) and `windsurf` (Spec Kit at the checked commit ships no Windsurf integration, so Design Kit does not invent one).
- **Tested by unit test:** for each of the 41 keys, `designkit init --agent <key>` accepts the key, writes only the listed files, each with the right extension and frontmatter shape (`SKILL.md` name + description, Markdown description, Copilot `.prompt.md`, Gemini and Tabnine TOML that parses, Goose YAML recipe, plain `COMMANDS.md`). Also: `--agent all` writes all 334 files, `--agent generic` writes only `.designkit/COMMANDS.md`, existing files are skipped and kept, and `designkit agents` lists every key with its folder and invocation.
- **Not run in the real tool:** no agent was run end to end in this round. Only Claude Code, Cursor and Codex were part of earlier rounds, and Codex's `.agents/skills/` folder was checked against `@openai/codex` 0.180.0. The other 37 agents were checked by unit test only.

## The nine commands

Every command file states what it reads, what it writes, hard rules and "Done When".

| Command | What it reads | What it writes |
| --- | --- | --- |
| `constitution` | `.designkit/memory/constitution.md`, the constitution template, real project facts, owner answers | `.designkit/memory/constitution.md` (versioned: semantic version, ratified date, last amended date; floors `A-001` to `A-008`, bar `B-001` to `B-005`, slop list `S-01` to `S-24`) |
| `design` | ratified constitution, design template, owner brief, 2-3 named real reference sites or products | `designs/NNN-slug/design.md` (surface, named references with borrowed trait and fit reason, real copy, IDs `VR-###`, `CP-###`, `IX-###`, `ST-###`, priorities P1-P3, measurable checks) |
| `clarify` | `design.md`, constitution, earlier answers | `design.md` only: answers in place plus a Clarifications log (up to 5 questions, one at a time) |
| `direction` | ratified constitution, clarified `design.md`, direction template and token starter, the named references | `designs/NNN-slug/direction.md` and `designs/NNN-slug/tokens.css` (named idea, B-004 reference table, app chrome and working controls, exact values, all component states, gate over every rule) |
| `tasks` | `design.md`, `direction.md`, `tokens.css`, constitution, tasks template | `designs/NNN-slug/tasks.md` (priority order, `[P]` markers, requirement IDs, working-control and state tasks, coverage table) |
| `analyze` | constitution, `design.md`, `direction.md`, `tokens.css`, `tasks.md`, optional `checklist.md` | Nothing. Strictly read-only: prints a CRITICAL / HIGH / MEDIUM / LOW report across eight areas: coverage, drift, constitution, references, copy pass, app screens, vague words, states and contrast |
| `checklist` | `design.md`, `direction.md`, `tokens.css`, `tasks.md`, constitution, checklist template | `designs/NNN-slug/checklist.md` (25 yes/no owner questions, each traced to an ID, incl. references, copy pass and app controls) |
| `implement` | constitution, `design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md` | App files, built from `tokens.css` only; ticks `tasks.md` phase by phase; every control works, no dead controls, chrome fits the surface |
| `review` | constitution, the design folder files, review template, the running page or app | `review.md` (bar answers, reference check, copy pass, measured checks, app checks, slop `S-01` to `S-24`, findings) and `review-360.png` + `review-1440.png`; on FAIL, fixes and a full re-review |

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
├── .agents/skills/designkit-<name>/SKILL.md    # --agent codex (shared with antigravity, docker-agent, muse, zed)
├── .designkit/COMMANDS.md                      # --agent generic (one file for all nine commands)
├── <other agent folder>/...                    # --agent <key>; see Supported agents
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

The slop rules live in the constitution template as `S-01` to `S-24`: concrete MUST NOT rules in three families, each with a short "What it looks like" line so an agent can spot it. The `review` command cites the rule numbers, and any hit is CRITICAL.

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

**Family 2, the "tasteful" defaults (`S-13` to `S-18`):** what a page lands on when it dodges family 1 and has no idea of its own. This is the family that the v0.1 Paper Spoon after page tripped: it passed `S-01` to `S-12` with 0 findings and still failed every rule below (see the [changelog](CHANGELOG.md#v01-output-now-fails-under-the-expanded-slop-list)).

| Rule | Must not ship | What it looks like |
| --- | --- | --- |
| `S-13` | The cream + terracotta "warm" default palette | Cream/off-white/beige background plus rust/terracotta/burnt-orange accent, both as computed HSL ranges |
| `S-14` | An oversized editorial serif hero with no visual anchor | h1 at 56px+ in a serif family on a flat background, first 800px has no image, illustration or product UI control |
| `S-15` | A product landing page that never shows the product working | Only copy; no rendered product screen, UI mock or live demo doing the product's main job in the first two viewports |
| `S-16` | An entire look made of words and rules | 0 images, 0 drawn illustrations, 0 rendered product UI, 0 texture layers, 0 keyframe animations |
| `S-17` | A numbered 1-2-3 "how it works" list as the main proof | "How it works" / "Three steps" section with exactly 3 numbered plain items and no product UI inside |
| `S-18` | Two pricing cards side by side as the pricing section | Exactly 2 plan cards in one row, each with a price, a short list and its own button |

**Family 3, the app-screen defaults (`S-19` to `S-24`):** what an "app" looks like when it is a static mock, a landing page in a window frame, or a dashboard of number cards. New in v0.3.

| Rule | Must not ship | What it looks like |
| --- | --- | --- |
| `S-19` | Fake or decorative chrome | A web page or mobile app with a fake browser bar, fake window title bar, fake traffic-light dots, fake address bar or fake device status bar. Only a desktop app gets window chrome, and it must be real |
| `S-20` | Rows of big stat cards as the dashboard | 3 or more equal cards in one row, each with a big number (24px+) and a label, as the first or main content of an app screen |
| `S-21` | Dead controls | Any visible button, link, tab, toggle, menu item or icon button that does nothing when used: `href="#"`, a click with no visible change, a "coming soon" control, a disabled primary button hiding a missing feature |
| `S-22` | A list, table or form without its states | No designed empty state (one that teaches the first step), no loading or error state where a real wait or request can occur, or a form with no inline error, busy state or success outcome |
| `S-23` | Marketing chrome or density inside an app screen | Hero, marketing footer, landing-page gaps, centered pitch or feature cards in the workspace; body outside 13-16px, workspace headings over 28px, h1 over 40px, desktop table rows outside 32-48px; chrome that does not fit the type (desktop needs a real title bar, working window controls and a menu bar; mobile needs a bottom tab bar with 44px+ targets; no website left rail in a desktop app) |
| `S-24` | A static app mock | An app screen you can only look at, with no working control in the first viewport that changes visible data or state |

## The bar to clear

The slop list says what a screen must not look like. The constitution also carries a positive gate, `B-001` to `B-005`:

- `B-001`: every screen has ONE named idea, written in `direction.md` section 1 as one sentence a stranger could repeat: "The page that ..." for a landing page, or "The app that ..." / "The screen that ..." for an app screen.
- `B-002`: the screen shows the product doing its job, with a rendered UI, product output or live demo in the first viewport (or right after the copy on phone). On an app screen, the working app itself is the product; a picture of it is not.
- `B-003`: `review.md` answers two questions with visible evidence: "What is the one thing you remember?" and "Where does the page show the product doing its job?". An empty answer, a restatement of the brief, or a mood word alone ("clean", "warm", "modern", "editorial", ...) is a CRITICAL fail.
- `B-004`: **named real references.** `design.md` and `direction.md` cite at least TWO named real reference sites or products. Each one gives the name and a working URL or exact product, what is specifically borrowed (layout, type, color or motion, with the exact trait), and why it fits this product. Generic or unnamed references ("clean and modern", "SaaS dashboards", "Dribbble inspiration", "Apple-like"), a missing borrowed trait or a missing fit reason is a CRITICAL fail in `direction` and `review`. The review checks that each borrowed trait shows on the running screen.
- `B-005`: **copy pass.** Every visible word is real copy: no lorem ipsum, no filler, no placeholder names ("Acme", "John Doe", "Item 1") unless the product sells templates, no "coming soon". Every button, tab and menu label names what happens when it is used ("Add invoice", "Move to airborne"), never a vague "Submit", "Continue", "Get started" or "Learn more". Every headline names one concrete thing. Every number, price, count and claim is true, computed from the data on screen, or marked sample. A copy finding is a review failure: CRITICAL for filler, a label that does not match the action, or an invented number; HIGH for a vague label.

A page that is only safe, warm and well-spaced fails this gate even when it passes every slop rule.

The constitution also sets accessibility floors (`A-001` to `A-008`): 4.5:1 body contrast, 3:1 large text, 44x44px tap targets, no sideways scroll at 360px, readable at 200% zoom, visible focus, no meaning by color alone, one `h1` and landmarks, reduced motion, and designed empty/error/loading/disabled states.

## Examples: one for each app type

Five examples under [`examples/`](examples): one for each app type, plus the gallery page that introduces them. Each one is a full run of the flow with its own folder: `design.md`, `direction.md` (with named references), `tokens.css`, `tasks.md`, `checklist.md`, `analyze-report.md`, `review.md`, a ratified constitution, and real Chromium measurements and screenshots at 360 and 1440. The four demo products are fictional; sample data lives in memory and resets on reload. The gallery page has no product data: it prints fresh Chromium previews and measured results from the four examples.

| App type | Example | Page path to host | Named idea |
| --- | --- | --- | --- |
| Website / examples gallery | [Examples Gallery](examples/gallery/README.md) | `examples/gallery/index.html` | The gallery that prints the four working examples as numbered proof plates, each opening its live demo in one click. |
| Website / landing page | Paper Spoon (round 2; v0.3.0 B-004 pass in round 4) | `examples/potluck/after/index.html` | The page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking. |
| Web app screen | [Settle](examples/settle/README.md) | `examples/settle/index.html` | The app that turns a studio's invoice inbox into one ledger line per bill, with a single Approve click that stamps it and moves the running total. |
| Desktop app window | [Updraft](examples/updraft/README.md) | `examples/updraft/index.html` | The desktop app that puts the gliding club's launch queue on colour-coded paper flight strips and moves each strip across four bays with one click. |
| Mobile app screen | [Wren](examples/wren/README.md) | `examples/wren/index.html` | The phone bird log that turns a sighting into three taps and stamps each species onto a hand-drawn life list. |

To host one, copy its folder (the page needs `styles.css`, `app.js`, `fonts/` and `designs/001-.../tokens.css` beside it). Nothing loads from the network. The gallery links to its neighbours with plain relative paths (`../potluck/`, `../settle/`, `../updraft/`, `../wren/` and `../../before/`), so on the owner's host it sits one level higher, beside those folders and under the site root's `before/` page.

### Website / examples gallery: Examples Gallery (proof sheet)

The entry page for the four demos, built as the fifth example through the same flow. It replaces the hand-written list with a printer's proof sheet: cool paper, ink rules, corner crop marks, a cyan-magenta-yellow registration mark and process-magenta plate numbers. Four plates print fresh Chromium previews in white mats with the name, type, one plain line, a five-swatch color bar from each example's tokens and three measured check rows; a working filter bar shows all four or one app type. An ink band links the unchecked before page. Syne + Instrument Sans + Space Mono, 96 tokens all used, 0 raw colors outside `tokens.css`, 36 requirement IDs, 0 slop findings.

![Examples Gallery proof sheet at 1440px](examples/gallery/designs/001-examples-gallery/review-1440.png)

- **Plates:** Paper Spoon (`previews/paper-spoon-1440.png`, link `../potluck/`), Settle (`previews/settle-1440.png`, link `../settle/`), Updraft (`previews/updraft-1440.png`, link `../updraft/`), Wren (`previews/wren-390.png` at native 390×844 in a 414px portrait plate, link `../wren/`). Previews are captured by `previews.mjs` in Chromium at a settled viewport (1440×900, Wren 390×844) and ship in `examples/gallery/previews/`.
- **Filters:** five buttons "Show all (4)", "Show website (1)", "Show web app (1)", "Show desktop app (1)", "Show mobile app (1)" set `aria-pressed`, hide non-matching plates and update a polite status line; keyboard Enter works; under reduced motion a click runs 0 animations.
- **Links:** plain relative demo links, three `../../before/` links (header, before band button, footer) and two repo links; `interactions.mjs` rejects leading slashes, `github.io` URLs, `#`, empty hrefs and missing anchors. The before band prints the before review's real figures: FAIL, 19 critical · 3 high findings, 12 of 12 S-01–S-12 rules hit, contrast 1:1 with 27 of 63 failing.
- **Working controls:** 18 of 18 live (5 filters, 13 links); 13 links audited; 0 dead.
- **References (`B-004`):** Typewolf (white-mat preview plates with a compact caption under the picture), Fonts In Use (work-first catalogue with ruled header, typed counts and small metadata rows) and Godly (one row of type filters with the pressed filter solid black). The rounded pill shape was dropped to keep rectangular tickets and avoid `S-12`.

Measured in real Chromium 161.0.8219.4 (`examples/gallery/designs/001-examples-gallery/measurements.json`):

| Check | 360px | 1440px |
| --- | --- | --- |
| Horizontal overflow | none (360 vs 360) | none (1440 vs 1440) |
| Text contrast, lowest | 5.33:1, 0 of 92 fail | 5.33:1, 0 of 101 fail |
| Tap targets under 44x44 | 0 of 18, smallest 82x44 | 0 of 18, smallest 82x44 |
| 200% zoom at 1440 | n/a | pass (layout 720, 0 clipped, 0 off-screen) |
| Console errors / reduced motion | 0 / pass (0 moving) | 0 / pass (0 moving) |
| Links / resources | 13 links audited, 0 dead / 7 local refs, 0 external | same |
| Screenshots | 360x5886 | 1440x5952 |

Review: **PASS**, 0 critical / high / medium / low; `B-001` to `B-005` pass; `S-19` to `S-24` n/a: landing page; 25 of 25 checklist answers Yes; analyze report 0 findings. Full flow docs in [`examples/gallery/designs/001-examples-gallery/`](examples/gallery/designs/001-examples-gallery/).

### Web app screen: Settle (invoice approval desk)

A working invoice desk for a fictional six-person design studio. Mint ledger palette (cool mint page, deep pine top bar, lime Approve action), Bricolage Grotesque + Archivo + DM Mono, 106 tokens, 47 requirement IDs, 0 slop findings.

![Settle invoice desk at 1440px](examples/settle/designs/001-invoice-desk/review-1440.png)

- **One ledger line per bill:** five sample invoices; status tag, supplier, invoice number, category, due date, amount, and the action buttons. The "4 to approve · £2,940.40 waiting" line is computed from the rows.
- **Approve invoice** turns the row to Approved and stamps a rotated APPROVED mark over it while counts and total update; **Put on hold**, **Return to inbox** and **Reopen invoice** are real moves.
- **States:** On hold filter starts empty (designed empty state + illustration), no-match search has its own empty state, **Sync inbox** shows 3 skeleton rows for 700ms then a status line, **Log an invoice** has inline errors, duplicate check, "Saving…" busy state and success line, and **Import a supplier list** adds valid rows while a bad line raises a list-level error banner naming the line.
- **Working controls:** 19 of 19 swept controls change the screen; 0 dead.
- **References (`B-004`):** Xero (one-line invoice ledger rows, right-aligned amounts, plain status labels, running total beside the list), Wise (deep forest + bright lime action on white), Things 3 for Mac (compact rows, one title, one clear action).

Measured in real Chromium 161.0.8219.4 (`examples/settle/designs/001-invoice-desk/measurements.json`):

| Check | 360px | 1440px |
| --- | --- | --- |
| Horizontal overflow | none (360 vs 360) | none (1440 vs 1440) |
| Text contrast, lowest | 5.11:1, 0 of 69 fail (+4 placeholders) | 5.11:1, 0 of 69 fail |
| Tap targets under 44x44 | 0 of 24, smallest 59x44 | 0 of 24, smallest 59x44 |
| 200% zoom at 1440 | n/a | pass (layout 720, 0 clipped, 0 off-screen) |
| Console errors / reduced motion | 0 / pass (0 moving) | 0 / pass |
| Screenshots | 360x2278 | 1440x1010 |

Review: **PASS**, 0 critical / high / medium / low. Full flow docs in [`examples/settle/designs/001-invoice-desk/`](examples/settle/designs/001-invoice-desk/).

### Desktop app window: Updraft (gliding club launch queue)

A real desktop window on a dark slate desk: title bar, working window controls, menu bar, toolbar, log-a-launch form, four strip bays and a status bar. There is no website left rail. Cool slate palette, colour-coded paper strips that change colour by bay (white Waiting, butter Grid, sky Airborne, mint Landed), Barlow Condensed + IBM Plex Sans + JetBrains Mono, 115 tokens, 61 requirement IDs, 0 slop findings.

![Updraft launch queue desktop window at 1440px](examples/updraft/designs/001-launch-queue/review-1440.png)

- **Real window chrome:** **Minimize window** collapses the window to a desk bar with **Restore window**; **Maximize window** fills the desk; **Close window** shows a "Window closed." panel with **Reopen Updraft**. The File / Edit / View / Help menus all do something (log a flight, sync, undo last move, clear search, view filters, About dialog with a self-made glider drawing).
- **Flight strips:** Waiting → Grid → Airborne → Landed → filed, one button naming the next step ("Move to grid", "Launch", "Land", "File strip"). Each move changes the strip's paper colour, bay counts, status line and focus; **Undo last move** restores it.
- **States:** Airborne starts empty with a self-made glider-and-tow-line illustration, Landed can be emptied by filing both strips, search no-match has a designed empty state, **Sync tower log** shows 12 skeleton strips for 720ms, the form has inline errors, "Adding…" busy state and success line.
- **Working controls:** 33 of 33 enabled controls and menu items change the screen; 0 dead.
- **References (`B-004`):** Transmit 5 for Mac (real title bar, toolbar and bottom status bar with compact rows), Flightradar24 (colour-coded flight tags over a dark slate surface, callsign and time on each tag), Things 3 for Mac (compact single-line rows and one clear action per row).

Measured in real Chromium 161.0.8219.4 (`examples/updraft/designs/001-launch-queue/measurements.json`):

| Check | 360px | 1440px |
| --- | --- | --- |
| Horizontal overflow | none (360 vs 360) | none (1440 vs 1440) |
| Text contrast, lowest | 5.55:1, 0 of 78 fail (+4 placeholders) | 5.55:1, 0 of 79 fail |
| Tap targets under 44x44 | 0 of 29, smallest 44x44 | 0 of 29, smallest 44x44 |
| 200% zoom at 1440 | n/a | pass (layout 720, 0 clipped, 0 off-screen) |
| Console errors / reduced motion | 0 / pass (0 moving) | 0 / pass |
| Chrome signals | titlebar 1, window controls 3, menubar 1, fake chrome 0 | same |
| Screenshots | 360x1932 | 1440x800 |

Review: **PASS**, 0 critical / high / medium / low. Full flow docs in [`examples/updraft/designs/001-launch-queue/`](examples/updraft/designs/001-launch-queue/).

### Mobile app screen: Wren (phone bird log)

A phone-first bird log at 360px, shown as a centred 390px app column on a mist-teal stage at desktop. Pine ink, kingfisher teal, marigold action, Gabarito + Atkinson Hyperlegible + Spline Sans Mono, hand-drawn wren, habitat stamps, sketch map and feather-and-binoculars empty state (all self-made SVG), 104 tokens, 0 slop findings.

![Wren phone bird log at 1440px](examples/wren/designs/001-bird-log/review-1440.png)

- **Today:** computed count line ("3 sightings · 6 birds logged today"), a field memo with a hand-drawn wren, **Log a sighting**, and three field cards. Each card has a habitat stamp, a count tag and **Add one more**, which adds one bird, updates the counts and shows a toast.
- **Three-tap log form:** Species, Count stepper (44x44 minus/plus, minus disabled at 1), Place; empty species shows "Name the bird you saw, for example “Wren”."; **Save sighting** shows "Saving…" for 500ms, then adds the card at the top or merges the same species and place today.
- **Life list:** first open shows three skeleton cards for 650ms; filters All / Garden / Water / Wood / Rare; **Rare** shows the designed empty state with **Show all species**.
- **Places:** a self-made sketch map and three place cards with computed totals; **Log from here** switches to Today with the form open and the place preset.
- **Bottom tab bar:** Today / Life list / Places, 64px tall, 44px+ targets, marigold active rule, focus moved to the new panel heading.
- **Working controls:** 21 of 21 controls change the screen; 0 dead.
- **References (`B-004`):** eBird (species checklist rows pairing name, count, place and time), AllTrails (forest green + sunshine yellow on clean white, small stat tags), Things 3 for iPhone (bottom tab bar with a large primary add action and short press/stamp feedback).

Measured in real Chromium 161.0.8219.4 (`examples/wren/designs/001-bird-log/measurements.json`):

| Check | 360px | 1440px |
| --- | --- | --- |
| Horizontal overflow | none (360 vs 360) | none (1440 vs 1440) |
| Text contrast, lowest | 5.71:1, 0 of 27 fail | 5.71:1, 0 of 27 fail |
| Tap targets under 44x44 (visible on load) | 0 of 8, smallest 111x44 | 0 of 8, smallest 111x44 |
| 200% zoom at 1440 | n/a | pass (layout 720, 0 clipped, 0 off-screen) |
| Console errors / reduced motion | 0 / pass (0 moving) | 0 / pass |
| Bottom nav | 1 (`nav.tabbar`, 3 items) | same |
| Screenshots | 360x800 + 5 state shots at 360 | 1440x800 |

Review: **PASS**, 0 critical / high / medium / low. Full flow docs in [`examples/wren/designs/001-bird-log/`](examples/wren/designs/001-bird-log/).

### Website / landing page: Paper Spoon, before and after

[`examples/potluck`](examples/potluck/README.md) is the website example: one static landing page (no build step) for **Paper Spoon**, a fictional family recipe box. The "before" page is a deliberately sloppy AI-style landing page. The "after" page is the same product built through the whole flow, in its round 2 form: the **index-card workbench**. The page is unchanged since round 2; round 4 re-ran the review under v0.3.0 and Paper Spoon passes.

| Before (sloppy) | After (Design Kit flow, round 2) |
| --- | --- |
| ![Paper Spoon before page at 1440px](examples/potluck/before/screenshots/before-1440.png) | ![Paper Spoon after page at 1440px](examples/potluck/designs/001-potluck-landing/review-1440.png) |

360px screenshots: [before](examples/potluck/before/screenshots/before-360.png), [after](examples/potluck/designs/001-potluck-landing/review-360.png).

The after build is a full run of the flow: [design.md](examples/potluck/designs/001-potluck-landing/design.md) -> [direction.md](examples/potluck/designs/001-potluck-landing/direction.md) + [tokens.css](examples/potluck/designs/001-potluck-landing/tokens.css) -> [tasks.md](examples/potluck/designs/001-potluck-landing/tasks.md) -> [checklist.md](examples/potluck/designs/001-potluck-landing/checklist.md) -> implement -> [review.md](examples/potluck/designs/001-potluck-landing/review.md), plus the [analyze report](examples/potluck/designs/001-potluck-landing/analyze-report.md) and the demo [constitution](examples/potluck/.designkit/memory/constitution.md) (v3.0.0).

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
| Slop rules | S-01 to S-12: 12 of 12 fail | S-01 to S-24: 0 findings (`S-19` to `S-24` n/a: landing page) |
| Bar `B-001` to `B-003` | no named idea, no product shown (fail) | answered with selectors and measured states (pass) |
| `B-004` named references | n/a in v0.2 | pass: Papier, Teenage Engineering, King Arthur Baking, each with borrowed trait, fit reason and where it shows |
| `B-005` copy pass | n/a in v0.2 | pass: 0 filler, 0 lorem, 0 placeholder names, 0 vague labels; sample content marked |
| Working product UI | none | fix chip (`1 tbs` to `1 tbsp`), 4 cook steps (2 taps to 50%), box form |

- Before review: **FAIL** (19 critical, 3 high), every finding citing a rule in [before/review.md](examples/potluck/before/review.md).
- After review: **PASS** (round 4 review under v0.3.0: 0 critical, 0 high, 0 medium, 0 low, 0 slop findings, `B-001` to `B-005` pass, `S-19` to `S-24` n/a: landing page) in [review.md](examples/potluck/designs/001-potluck-landing/review.md). The round 2 review under v2.0.0 is in git history at `b23dae6`.
- **Round 4 (v0.3.0 B-004 pass):** Paper Spoon passes `B-004` with no page change. `design.md` section 4 and `direction.md` section 5 name Papier (https://www.papier.com; paper-card edges, ink outline, printed rules), Teenage Engineering (https://teenage.engineering; product shown large on a flat colour field with small technical labels) and King Arthur Baking (https://www.kingarthurbaking.com; recipe order and red as a marks-only accent), each with a fit reason and selectors. The constitution moved to v3.0.0 with `S-19` to `S-24` (n/a: landing page), `B-004` and `B-005`. The round 3 regrade that recorded the `B-004` failure is in the [changelog](CHANGELOG.md#round-2-output-under-the-new-direction-and-copy-rules), the round 4 record in [CHANGELOG.md](CHANGELOG.md#round-4-paper-spoon-passes-b-004) and the [potluck README](examples/potluck/README.md#round-4-regrade-design-kit-v030).
- The v0.1 after page (cream `#F6F0E2` + rust `#B0331A`, Fraunces hero, all text, 1-2-3 steps, two price cards) passed the old gate and now fails `S-13` to `S-18` and `B-001` to `B-003`. Its regrade table is in the [changelog](CHANGELOG.md#v01-output-now-fails-under-the-expanded-slop-list), and the page itself stays in git history at `131c2e7`.

## Status

v0.4.0. Honest notes:

- What is tested: the CLI and installed files (38 unit tests, `python3 -m unittest discover -s tests` from a clone: clean-folder init, every agent key with its files and format shape, `generic`, `all`, `designkit agents`, overwrite refusal, helper numbering, slop `S-01` to `S-24`, bar `B-001` to `B-005`, `B-004` and `B-005` in templates and commands), and the five examples (Paper Spoon, Settle, Updraft, Wren, gallery) measured in real Chromium by `verify.mjs` / `examples/verify-app.mjs` and the gallery's `interactions.mjs`, locally and in GitHub Actions.
- What is not tested: the agent integrations. Only Claude Code, Cursor and Codex were part of earlier rounds (Codex's skill folder was checked against `@openai/codex` 0.180.0). The other 37 agents and every new format added in v0.4.0 (Copilot prompts, Gemini and Tabnine TOML, Goose YAML recipes, Forge/Junie/Cline hyphenated commands, all skill folders) are checked by unit test only and were not run in the real tool. The nine commands were run on the Paper Spoon demo, the three round 3 examples and the gallery page only; they are untested in real third-party projects, and the example flow files, checklist answers and reviews were written in a walkthrough by the owner, not by an independent user. The demo products are fictional: sample data lives in memory and loading waits are local simulations (no network calls). The gallery has no product data; click-through of its hosted-only links (`../potluck/` and so on, `../../before/`) is checked on the owner's host; locally their hrefs are audited.
- Release: v0.4.0 is tagged in git and published on the [GitHub release page](https://github.com/Nom-nom-hub/design-kit/releases/tag/v0.4.0) with the wheel and sdist attached. `.github/workflows/release.yml` builds both files on a `v*.*.*` tag, reads the notes from `CHANGELOG.md` and creates the GitHub release. GitHub is the only install path: the git repository or the wheel on the release page.
- `gh-pages` was not touched in any round. Hosted copies are updated by the owner.
- Not in v0.4: a Design Kit website, editor extensions, a hook system, and a web UI.

## License

MIT, copyright 2026 Teck. See [LICENSE](LICENSE).
