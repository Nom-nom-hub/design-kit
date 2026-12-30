# Changelog

All notable changes to Design Kit. Dates are 2026-12-29 unless noted; v0.4.0 is 2026-12-30.

## v0.4.0 - Round 6: 40 coding agents from one table, and the first tagged release

### Why

The kit shipped command files for three agents only (Claude Code, Cursor and Codex). Users of other coding agents were left out, and nothing was released: no PyPI package, no tag, no GitHub release. Round 6 replaces the hard-coded three-agent map with a data-driven table and adds a real release pipeline.

### Many agents, data driven

- New `designkit/integrations.py`: one table of 41 integrations. Each row has a key, display name, folder, file pattern, format and invocation syntax. `designkit init` reads the table.
- 40 agents plus `generic`: `claude`, `codex`, `cursor`, `amp`, `antigravity`, `alquimia`, `auggie`, `bob`, `cline`, `codebuddy`, `command-code`, `copilot`, `devin`, `docker-agent`, `droid`, `dsh`, `firebender`, `forge`, `gemini`, `goose`, `grok`, `junie`, `kilocode`, `kimi`, `kiro`, `lingma`, `mcode`, `muse`, `omp`, `opencode`, `pi`, `qodercli`, `qwen`, `rovodev`, `shai`, `tabnine`, `trae`, `vibe`, `zcode`, `zed`.
- Formats: Markdown with description frontmatter (`amp`, `auggie`, `codebuddy`, `kilocode`, `kiro`, `omp`, `opencode`, `pi`, `qwen`, `shai`, `firebender`), plain Markdown with no frontmatter (`cursor`), Markdown with name and description frontmatter (`cline`, `forge`, `junie`), `SKILL.md` skills with name and description frontmatter (`codex` and 19 more agents), Copilot prompt files at `.github/prompts/designkit.<name>.prompt.md`, TOML commands (`gemini`, `tabnine`), Goose YAML recipes (`goose`), and one plain `COMMANDS.md` for `generic`.
- Folders, file names and invocation prefixes were checked against Spec Kit's integration source (`github/spec-kit`, commit `571736d35db0f0611f2faf90bc0703f2eb632670`, 2026-12-22) on 2026-12-30. Design Kit writes its own text and keeps its own nine `designkit.*` command names.
- The three original agents keep their exact output: `.claude/commands/designkit.<name>.md` (description frontmatter), `.cursor/commands/designkit.<name>.md` (no frontmatter), `.agents/skills/designkit-<name>/SKILL.md` (name and description frontmatter).
- `--agent all` writes every integration: 334 files (9 shared files and 325 command files; folders used by more than one agent, such as `.agents/skills/`, are written once). `--agent generic` writes one file, `.designkit/COMMANDS.md`, that lists the nine commands and how any agent should run them. The default stays `claude`.
- New `designkit agents` command: prints each key with its folder and file and its invocation syntax, one line each. The same table is in the README under "Supported agents".
- Not in the table: `hermes` (Spec Kit writes to `~/.hermes/skills` in the user's home folder), `none` (no command files), and `windsurf` (Spec Kit at the checked commit ships no Windsurf integration).
- 6 new unit tests cover: every key accepted by `init` with files in the right place and the right format shape, `all` writes all 334 files, `generic` writes one file and no agent folders, existing files skipped and edits kept, `agents` lists every key, and the table is complete. 38 tests total.

### Release

- Version 0.4.0 in `pyproject.toml` and `designkit/__init__.py`; the CLI prints `designkit 0.4.0`.
- New `.github/workflows/publish-pypi.yml`: runs on `v*.*.*` tags, checks the tag matches `pyproject.toml`, runs the tests, builds the sdist and wheel, and publishes `designkit-cli` to PyPI with Trusted Publishing (`pypa/gh-action-pypi-publish`, `id-token: write`, environment `pypi`).
- New `.github/workflows/release.yml`: runs on `v*.*.*` tags, checks the tag matches `pyproject.toml`, runs the tests, builds the sdist and wheel, takes the release notes from the matching `CHANGELOG.md` section and creates the GitHub release with both files attached.
- README Install section: `uv tool install designkit-cli` or `pipx install designkit-cli` once it is on PyPI, plus the pipx-from-repo path that works today, and `designkit --version` showing 0.4.0.
- Tag `v0.4.0` created on the round 6 branch commit (the PR is open, not merged; the tag becomes reachable from `main` when the PR is merged).
- `gh-pages` was not touched.

### Docs

- README: Supported agents table (41 rows), how the table was checked, which agents were only unit-tested, updated Install, Quick start, repo tree and Status.
- This changelog. Kit rules, templates and the nine commands are unchanged; the five examples are unchanged.

## v0.3.0 - Round 3: app-screen rules, named references, copy pass, and three new examples

### Why

Round 2 passed the owner's bar ("looks good now"), but the kit only knew landing pages. It had no rules for real app UI, let references stay vague, never checked the copy, and had no worked example of a web app, desktop app or mobile app. Round 3 adds those rules to the kit and one measured example for each app type.

### Kit (PR #7)

- Constitution template: new slop family 3, `S-19` to `S-24`, in the same format as the earlier families, each with a "What it looks like" line and checkable thresholds:
  - `S-19` fake or decorative chrome (fake browser bar, fake window title bar or traffic lights, fake address bar, fake phone status bar); only a desktop app gets window chrome, and it must be real.
  - `S-20` rows of big stat cards as the dashboard (3 or more equal cards in one row, each with a 24px+ number, first or main content).
  - `S-21` dead controls (`href="#"`, a click with no visible change, "coming soon", a disabled primary button hiding a missing feature).
  - `S-22` a list, table or form without its designed states (empty state that teaches the first step, loading, error, form inline error, busy state, success outcome).
  - `S-23` marketing chrome or density inside an app screen, or chrome that does not fit the type (hero, marketing footer, landing gaps, centered pitch, feature cards; body outside 13-16px, workspace headings over 28px, h1 over 40px, desktop table rows outside 32-48px; desktop needs a real title bar, working window controls and a menu bar; mobile needs a bottom tab bar with 44px+ targets; no website left rail in a desktop app).
  - `S-24` static app mock (no working control in the first viewport that changes visible data or state).
- New bar rule `B-004` named real references: `design.md` and `direction.md` must cite at least two named real reference sites or products, each with a working URL or exact product, the borrowed trait (layout, type, color or motion) and why it fits this product. Generic or unnamed references ("clean and modern", "SaaS dashboards", "Dribbble"), a missing borrowed trait or a missing fit reason is a CRITICAL fail in `direction` and `review`; the review checks that each borrowed trait shows on the running screen.
- New bar rule `B-005` copy pass: no lorem ipsum, filler, placeholder names or "coming soon"; every button, tab and menu label names what happens; every headline names one concrete thing; every number, price, count and claim is true, computed or marked sample. A copy finding is a review failure: CRITICAL for filler, a label that does not match its action, or an invented number; HIGH for a vague label.
- Commands updated:
  - `design`: records the surface, 2-3 named references with borrowed trait and fit reason, real copy, and copy, interaction and state IDs (`CP-###`, `IX-###`, `ST-###`).
  - `direction`: B-004 reference table, app chrome that fits the type, working controls, all states, and the gate over `S-01` to `S-24` and `B-001` to `B-005`.
  - `analyze`: new reference, copy pass and app-screen areas (eight areas total), still read-only.
  - `checklist`: owner questions for references, copy and app controls.
  - `review`: named-reference check, copy pass, app-screen checks; a copy finding fails the review.
  - `constitution`, `implement`, `tasks`: v0.3.0 draft, app-screen defaults (12 app defaults in the template), working-control and state tasks, no dead controls, chrome fits the surface.
- CLI version 0.3.0; 32 unit tests cover all three slop families, `B-004`, `B-005`, the app-screen rules in the templates and commands, and the installed files.

### Shared app tooling

- `examples/verify-app.mjs` extends the Potluck verifier: same measurable checks (overflow at 360 and 1440, contrast, tap targets, 200% zoom, console, reduced motion) plus app signals (`appType`, real chrome, `fakeChrome`, `missingWindowChrome`, `statCardRows`, `placeholderLinks`, `missingAnchorTargets`, bottom navs, density) and copy signals (`loremHits`, `placeholderNameHits`, `vagueControls`, control labels, headlines). It waits out infinite entrance animations before measuring, and `--interactions <module>` runs an example's own `checkInteractions(page)` at 360.
- Each new example carries an identical copy as `verify.mjs` and its own `interactions.mjs` for its flows. Each run overwrites `designs/001-.../measurements.json` and `review-360.png` / `review-1440.png`.
- `.github/workflows/demo-verify.yml` now triggers on `examples/**` and on the workflow file, guarded with existence checks so it still runs while the examples are on separate branches. It installs dependencies, copies the self-hosted Fontsource woff2 files, measures Potluck before and after plus each new example, and commits fonts, measurements and screenshots as Teck.

### Web app screen: Settle (PR #8)

- `examples/settle`: Settle, a fictional invoice desk for Fieldnote Studio, `designs/001-invoice-desk/`. Mint ledger palette (cool mint page, deep pine top bar, lime Approve action), Bricolage Grotesque + Archivo + DM Mono, 106 tokens all used, 0 raw hex, 47 requirement IDs, 18 tasks, 25 of 25 checklist answers Yes, analyze report with 0 findings.
- Named idea: *the app that turns a studio's invoice inbox into one ledger line per bill, with a single Approve click that stamps it and moves the running total.*
- References (`B-004`): Xero, Wise, Things 3 for Mac, each with borrowed trait, fit reason and where it shows.
- Working product: five sample invoices in one ledger list with computed counts and total; Approve stamps the row, Hold / Return / Reopen move it; filters, search, Log an invoice form with inline errors, duplicate check and busy state, Import a supplier list with a list-level error for a bad line, Sync inbox skeletons, and designed empty states (On hold filter, no-match search).
- Review: PASS, 0 critical / high / medium / low, all 24 slop rules pass, `B-001` to `B-005` pass, 25 of 25 checklist answers Yes.

Measured in real Chromium 161.0.8219.4 (`examples/settle/designs/001-invoice-desk/measurements.json`):

| Check | Result |
|-------|--------|
| Horizontal overflow at 360 / 1440 | none (360 vs 360, 1440 vs 1440) |
| Text contrast | lowest 5.11:1; 0 failures of 69 text nodes at both widths, plus 4 placeholders |
| Tap targets at 360 | 0 of 24 fail; smallest 59x44 |
| 200% zoom at 1440 | pass: layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console errors | 0 at both widths |
| App signals | `web-app`, `fakeChrome` 0, `statCardRows` 0, dead links 0, missing anchors 0 |
| Density | 1440: h1 30px, median body 13px, invoice rows 62px; 360: rows 164.2px stacked |
| Copy signals | lorem 0, placeholder names 0, vague labels 0 |
| Working controls | interactions: 12 of 12 checks pass, 19 swept controls all change the screen, 0 dead |
| Reduced motion | pass (0 elements with motion) |
| Slop findings, S-01 to S-24 | 0 |
| Screenshots | 360x2278, 1440x1010 |

### Desktop app window: Updraft (PR #10)

- `examples/updraft`: Updraft, the fictional Kinross Gliding Club launch queue, `designs/001-launch-queue/`. Real desktop window on a dark slate desk: 48px title bar, three working window controls, menu bar, toolbar, log-a-launch form, four colour-coded strip bays and a status bar; no website left rail. Barlow Condensed + IBM Plex Sans + JetBrains Mono, 115 tokens all used, 61 requirement IDs, 20 tasks, 25 of 25 checklist answers Yes, analyze report with 0 findings.
- Named idea: *the desktop app that puts the gliding club's launch queue on colour-coded paper flight strips and moves each strip across four bays with one click.*
- References (`B-004`): Transmit 5 for Mac, Flightradar24, Things 3 for Mac, each with borrowed trait, fit reason and where it shows.
- Working product: strips move Waiting -> Grid -> Airborne -> Landed -> filed by one button naming the next step ("Move to grid", "Launch", "Land", "File strip"); colour, counts, status line and focus follow. Minimize collapses to a desk bar, Maximize fills the desk, Close shows a "Window closed." panel with Reopen; all 10 enabled menu items work (log a flight, sync, undo last move, clear search, view filters, About dialog); Undo is disabled until the first move. Airborne starts empty with a self-made glider drawing; Landed can be emptied by filing; search no-match state; Sync tower log skeletons; form inline errors, busy state and success line.
- Review: PASS, 0 critical / high / medium / low, all 24 slop rules pass, `B-001` to `B-005` pass, 25 of 25 checklist answers Yes.

Measured in real Chromium 161.0.8219.4 (`examples/updraft/designs/001-launch-queue/measurements.json`):

| Check | Result |
|-------|--------|
| Horizontal overflow at 360 / 1440 | none (360 vs 360, 1440 vs 1440) |
| Text contrast | lowest 5.55:1; 0 failures of 78 (360) and 79 (1440), plus 4 placeholders |
| Tap targets at 360 | 0 of 29 fail; smallest 44x44 |
| 200% zoom at 1440 | pass: layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console errors | 0 at both widths |
| App and chrome signals | `desktop-app`: titlebar 1, window controls 3, menubar 1; `fakeChrome` 0, `missingWindowChrome` empty, `statCardRows` 0 |
| Density | h1 24px at 360 / 30px at 1440, median body 13px, controls and menu rows 44px |
| Copy signals | lorem 0, placeholder names 0, vague labels 0 |
| Working controls | interactions: 14 of 14 checks pass, 33 of 33 enabled controls and menu items change the screen, 0 dead |
| Reduced motion | pass (0 elements with motion) |
| Slop findings, S-01 to S-24 | 0 |
| Screenshots | 360x1932, 1440x800 |

### Mobile app screen: Wren (PR #9)

- `examples/wren`: Wren, a fictional phone bird log, `designs/001-bird-log/`. Phone-first layout at 360px, centred 390px app column on a mist-teal stage at desktop; pine ink, kingfisher teal, marigold action; Gabarito + Atkinson Hyperlegible + Spline Sans Mono; 104 tokens all used, 0 raw hex, 53 requirement IDs, 12 tasks, 25 of 25 checklist answers Yes, analyze report with 0 findings.
- Named idea: *the phone bird log that turns a sighting into three taps and stamps each species onto a hand-drawn life list.*
- References (`B-004`): eBird, AllTrails, Things 3 for iPhone, each with borrowed trait, fit reason and where it shows.
- Working product: Today list with computed sighting and bird counts, field memo with a hand-drawn wren, and three field cards whose **Add one more** adds a bird, updates the counts and shows a toast. Three-tap log form (Species with inline error, Count stepper with 44x44 buttons, Place) with "Saving…" busy state, add-or-merge save, toast and focus move. Life list: skeleton cards on first open, habitat filters, Rare empty state with **Show all species**. Places: self-made sketch map and computed place totals; **Log from here** opens the form with the place preset. Bottom tab bar: Today / Life list / Places, 64px tall, 44px+ targets.
- Review: PASS, 0 critical / high / medium / low, all 24 slop rules pass, `B-001` to `B-005` pass, 25 of 25 checklist answers Yes.

Measured in real Chromium 161.0.8219.4 (`examples/wren/designs/001-bird-log/measurements.json`):

| Check | Result |
|-------|--------|
| Horizontal overflow at 360 / 1440 | none (360 vs 360, 1440 vs 1440) |
| Text contrast | lowest 5.71:1; 0 failures of 27 at both widths |
| Tap targets at 360 (visible on load) | 0 of 8 fail; smallest 111x44 |
| 200% zoom at 1440 | pass: layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console errors | 0 at both widths |
| App signals | `mobile-app`, bottom nav 1 (`nav.tabbar`, 3 items), `fakeChrome` 0, `statCardRows` 0 |
| Density | h1 28px, median body 13px, field cards 121px |
| Copy signals | lorem 0, placeholder names 0, vague labels 0 |
| Working controls | interactions: 13 of 13 checks pass, 21 of 21 sweeps |
| Reduced motion | pass (0 elements with motion) |
| Slop findings, S-01 to S-24 | 0 |
| Screenshots | 360x800, 1440x800, plus 5 state shots at 360 |

### Round 2 output under the new direction and copy rules

The Paper Spoon after page stays unchanged as the website / landing page example. Re-graded against v0.3.0 with the new verifier and the new bar rules:

| Rule | Result | Evidence |
|------|--------|----------|
| `B-004` named real references | **FAIL** | `design.md` section 4 names three real sites (papier.com, teenage.engineering, kingarthurbaking.com) with Take / Do not take, but no "Why it fits this product" sentence. `direction.md` section 5 gives what was taken with no borrowed-trait label (layout / type / color / motion), no fit reason and no "where it shows" column. Under v0.3.0 the review sends this back to `design` and `direction`. |
| `B-005` copy pass | Pass | New verifier `copySignals` on the running after page: lorem 0, placeholder names 0, filler 0, vague control labels 0 at 360 and 1440. Labels match actions ("Start a box", "Add to the box", the fix chip names its change, cook steps toggle); headlines name concrete things; the price note marks prices as sample content. |
| `S-19` to `S-24` | n/a: landing page | No app screen in this example. |
| `S-01` to `S-18`, `B-001` to `B-003` | Pass | Still 0 slop findings; both bar questions answered with selectors and measured states. |
| Measurable checks (new verifier re-run) | Pass | Overflow none at 360 and 1440; contrast 5.71:1, 0 of 73 fail (+1 placeholder); taps 0 of 19 fail, smallest 57x44; 200% zoom pass; console 0; reduced motion 0 moving; `placeholderLinks` 0, `missingAnchorTargets` 0, `statCardRows` 0, `fakeChrome` 0. |

So round 2 fails the new direction check (`B-004`), not the copy pass (`B-005`). This subsection is the round 3 regrade record. Round 4 below fixes the documentation gap, and Paper Spoon now passes v0.3.0 with no page change.

### Docs (PR #11)

- Root `README.md`: v0.3.0 overview, updated command table, slop family 3, `B-004` and `B-005`, examples for every app type with screenshots, page paths and measured tables, and the Paper Spoon regrade.
- `examples/potluck/README.md`: "Round 3 regrade" section.
- This changelog.
- `gh-pages` was not touched.

### Round 4: Paper Spoon passes B-004

Round 4 closes the one gap left by the round 3 regrade: Paper Spoon is the kit's flagship landing page, and under v0.3.0 it failed `B-004`. A real B-004 pass on the page as built found three named real references whose borrowed traits were already visible on the page. No page file, token or style changed; the gap was documentation only.

- References (`B-004`), now in `design.md` section 4 and `direction.md` section 5 with borrowed trait, fit reason and where it shows:
  - Papier (https://www.papier.com): layout, stationery cards as physical paper objects (rounded card edges, ink outline, printed rules) -> `.scan-card`, `.typed-card`, `.scan-card__top`, `.scan-card::after`.
  - Teenage Engineering (https://teenage.engineering): layout and type, the product shown large and up front on a flat full-bleed colour field with small technical labels naming its parts -> `.band--cobalt` / `.band--yellow` / `.band--ink`, `.split__stage`, `.phone`, `.kicker`, `.scan-card__label`, `.typed-card__label`, `.phone__bar`, `.cook-step__num`.
  - King Arthur Baking (https://www.kingarthurbaking.com): layout and color, recipe page order (title, ingredient list, notes) with red as a separate accent for labels and rules only -> card title/list/note blocks, `--color-red` marks (`.scan-card__top`, `.scan-card__word`, `.typed-amount`, `#fix-status`, `.box__item`).
- Paper Spoon constitution: v2.0.0 to v3.0.0, adding slop family 3 (`S-19` to `S-24`, n/a on a landing page), `B-004` and `B-005`.
- `direction.md`: section 5 replaced with the B-004 reference table; gate table now 41 rules (`S-01` to `S-24`, `B-001` to `B-005`; `S-19` to `S-24` n/a: landing page).
- Review re-run under v0.3.0 (`designs/001-potluck-landing/review.md`): **PASS**, 0 critical / high / medium / low, 0 slop findings, `B-001` to `B-005` pass, `S-19` to `S-24` n/a: landing page.
- Re-measured with the v0.3.0 verifier in real Chromium 161.0.8219.4; numbers unchanged: overflow none at 360 and 1440, contrast 5.71:1 (0 of 73 fail, +1 placeholder passes), taps 0 of 19 (smallest 57x44), 200% zoom pass, console 0, reduced motion 0 moving, copy signals lorem 0 / placeholder names 0 / vague labels 0 / filler 0, fix chip and cook mode work, all box states reached.
- Other examples: Settle, Updraft and Wren already have B-004 tables with borrowed trait, fit reason and where it shows, and every trait shows on their running screens; their designs were not changed.
- Docs: `examples/potluck/README.md` (round 4 regrade), root `README.md` (example table and Paper Spoon section), this changelog. Kit version stays 0.3.0; no kit rule, template or command changed.
- `gh-pages` was not touched.

### Round 5: Examples gallery as the fifth example

- `examples/gallery/`: the examples gallery rebuilt through the full Design Kit flow, replacing the hand-written list that sat outside the kit. Printer's proof sheet: cool paper `#EEF1ED`, ink rules, corner crop marks, cyan-magenta-yellow registration mark, process magenta `#C2005F`; Syne + Instrument Sans + Space Mono, 96 tokens all used, 0 raw colors outside `tokens.css`, 36 requirement IDs, 20 tasks, 25 of 25 checklist answers Yes, analyze report 0 findings.
- Named idea: *the gallery that prints the four working examples as numbered proof plates, each opening its live demo in one click.*
- References (`B-004`): Typewolf (white-mat preview plates with a compact caption under the picture), Fonts In Use (work-first catalogue with ruled header, typed counts and small metadata rows) and Godly (one row of type filters with the pressed filter solid black). The rounded pill shape was dropped to keep rectangular tickets and avoid `S-12`.
- Plates: Paper Spoon, Settle and Updraft print fresh Chromium previews at 1440×900 full width in white mats; Wren prints its 390×844 phone preview at native size in a 414px portrait plate. Each plate carries name, type, one plain line, a five-swatch color bar from that example's `tokens.css`, three measured check rows (real values, re-confirmed by re-running the four examples' verifier into temporary outputs in Chromium 161.0.8219.4) and one CTA.
- Previews: `examples/gallery/previews.mjs` captures `previews/paper-spoon-1440.png`, `previews/settle-1440.png`, `previews/updraft-1440.png` and `previews/wren-390.png` from `../potluck/after/index.html`, `../settle/index.html`, `../updraft/index.html` and `../wren/index.html` (fonts ready, reduced motion on, settled viewport, viewport-only). No runtime network requests.
- Links: plain relative demo links `../potluck/`, `../settle/`, `../updraft/`, `../wren/`, three `../../before/` links, two repo links to `https://github.com/Nom-nom-hub/design-kit`, plus `#examples`, `#main`, `#top`; no leading slash and no `github.io` URL. `interactions.mjs` audits every href, rejects placeholders and missing anchors, checks four images at natural size, audits local resources, checks copy strings, five filter states plus reset, keyboard Enter and reduced motion.
- Filters: five buttons ("Show all (4)", "Show website (1)", "Show web app (1)", "Show desktop app (1)", "Show mobile app (1)") set `aria-pressed`, toggle `hidden` plates and update a polite status line; 18 of 18 controls live; 0 dead.
- Before band and footer: ink band linking the unchecked before page with its real FAIL numbers (19 critical, 3 high, 12 of 12 S-01–S-12 rules hit, contrast 1:1 with 27 of 63 failing); footer with version line and self-contained note.
- Review: PASS, 0 critical / high / medium / low, 0 slop findings, `B-001` to `B-005` pass, `S-19` to `S-24` n/a: landing page, 25 of 25 checklist answers Yes.

Measured in real Chromium 161.0.8219.4 (`examples/gallery/designs/001-examples-gallery/measurements.json`):

| Check | Result |
|-------|--------|
| Horizontal overflow at 360 / 1440 | none (360 vs 360, 1440 vs 1440) |
| Text contrast | lowest 5.33:1 (`p.kicker`, `#C2005F` on `#EEF1ED`); 0 failures of 92 (360) and 101 (1440) |
| Tap targets at 360 | 0 of 18 fail; smallest 82x44 |
| 200% zoom at 1440 | pass: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen |
| Console errors | 0 at both widths |
| App signals | `landing`, `fakeChrome` 0, `statCardRows` 0, placeholder links 0, missing anchors 0, 18 controls |
| Links / resources | 13 links audited (4 demo exact, 3 before, 2 repo, 4 in-page), 0 dead; 7 local refs, 0 external |
| Filters | 5 of 5 cases + keyboard Enter + reduced-motion click pass; 0 animations under reduce |
| Copy signals | lorem 0, placeholder names 0, vague labels 0, filler 0 |
| Slop findings, S-01 to S-24 | 0 (`S-19` to `S-24` n/a: landing page) |
| Visual mix | 4 preview images, 4 color bars, 1 registration SVG (84x84), 0 keyframes, 0 animated elements |
| Reduced motion | pass (0 elements with motion) |
| Tokens | 96 defined, 96 used, 0 raw hex/rgb/hsl outside `tokens.css` |
| Screenshots | review-360.png 360x5886, review-1440.png 1440x5952 |

- Docs: `examples/gallery/README.md`, root `README.md` (examples table, gallery section, counts to five, status), this changelog; `.github/workflows/demo-verify.yml` now installs gallery dependencies, copies gallery fonts, captures gallery previews and runs the gallery verify, and skips `examples/gallery/package-lock.json`. Kit version stays 0.3.0; no kit rule, template or command changed; the four examples' designs were not changed.
- `gh-pages` was not touched.

## v0.2.0 - Round 2: the "tasteful" slop family, the bar to clear, and a rebuilt demo

### Why

The owner looked at the hosted v0.1 Paper Spoon "after" page and called it "lowkey garbage". The diagnosis: the review gate only carried a negative slop list (`S-01` to `S-12`), so the flow dodged the purple gradient page and landed in the next AI default: cream background, rust accent, giant editorial serif hero, all text, zero product shown, and the safe layout (hero, 1-2-3 steps, two pricing cards, FAQ). It passed review with 0 findings because nothing in the rules forbade taste-free "tasteful" design.

### Kit (PR #4)

- Constitution template: new slop family 2, `S-13` to `S-18`, same format as `S-01` to `S-12`, each with a "What it looks like" line and checkable thresholds:
  - `S-13` cream/beige page with a rust/terracotta accent as the default "warm" palette (computed HSL ranges).
  - `S-14` oversized editorial serif hero over a plain background with no visual anchor.
  - `S-15` product landing page that never shows the product working.
  - `S-16` a page whose whole look is words and rules (no image, illustration, UI, texture or motion).
  - `S-17` numbered 1-2-3 "how it works" list as the main proof.
  - `S-18` two pricing cards side by side as the pricing section.
- Positive gate `B-001` to `B-003` in the constitution template and enforced by `review`:
  - `B-001` one named idea in `direction.md` section 1, written as a sentence a stranger could repeat ("The page that ...").
  - `B-002` the product doing its job on screen, shown with rendered UI, product output or a live demo.
  - `B-003` `review.md` answers "What is the one thing you remember?" and "Where does the page show the product doing its job?" with a selector or measured value; an empty or mood-word answer ("clean", "warm", "modern", "editorial", ...) is a CRITICAL FAIL.
- `review` now runs all 18 S-rules plus the bar questions; `direction` requires the named idea sentence.
- CLI version 0.2.0; 27 unit tests cover both slop families and `B-001` to `B-003` in the templates and commands.

### Demo rework (PR #5)

- `examples/potluck/after/{index.html,styles.css,app.js}` and `examples/potluck/designs/001-potluck-landing/tokens.css` rebuilt around one named idea: *the page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.*
- Hero: cobalt band with the scanned Sunday Sauce card beside the typed copy and a working fix-a-word chip (`1 tbs` to `1 tbsp`, status `Fixed`).
- Cook mode: butter yellow band with a phone mock, four tappable steps and live progress (text and bar).
- The box: self-made recipe-box SVG illustration (credited), working form with empty, error, success and disabled states.
- Price: one ink band with one statement and one button; no plan cards and no 1-2-3 list.
- Type: Anton, Space Grotesk, Caveat (scan card only) and IBM Plex Mono; no Inter and no serif. 75 tokens, all used, 0 raw hex or px font sizes in `after/styles.css`.
- `verify.mjs` extended with family-2 signals, product demo checks and a reduced-motion context; the GitHub Actions workflow regenerated the fonts, `after/measurements.json`, `before/measurements.json` and both review screenshots in real Chromium.
- Flow docs rewritten for round 2: 40 requirement IDs, 18 tasks, 24-check owner checklist, analyze report and a PASS review with S-01 to S-18 evidence.

Measured on the new after page (real Chromium 161.0.8219.4, `examples/potluck/after/measurements.json`):

| Check | Result |
|-------|--------|
| Horizontal overflow at 360 / 1440 | none (`scrollWidth` 360 / 1440) |
| Text contrast | lowest 5.71:1 (`#fix-status` `#C42135` on `#FCFDFF`, 12px 500); 0 failures of 73 text nodes, plus 1 placeholder |
| Tap targets at 360 | 0 failures of 19; smallest 57x44 |
| 200% zoom at 1440 | pass: layout 720px, `scrollWidth` 1440, 0 clipped, 0 off-screen |
| Console errors | 0 |
| Fix chip | works: `1 tbs` to `1 tbsp`, status `Fixed`, `aria-pressed=true` |
| Cook mode | works: two taps give `2 of 4 steps done`, bar 50% |
| States | empty, error (empty and short), success, disabled (3 cards) all reached |
| Reduced motion | 0 elements with motion |
| Slop findings, S-01 to S-18 | 0 (`warmDefault` false, `editorialHero` false, `numberedProof` 0, `twoPriceCards` 0, `wordsOnly` false) |
| Product UI | 7 controls in main, 1 in the first viewport at 1440 |
| Visual mix | 1 illustration (336x224 at 1440), 3 keyframes, 3 animated elements |

### v0.1 output, now fails under the expanded slop list

The v0.1 after page (last seen on `main` at commit `131c2e7`, replaced in PR #5) passed the v0.1 gate with 0 findings. Re-graded with the new `verify.mjs` before it was replaced, it fails the expanded gate:

| Rule | v0.1 output | Result under v0.2 |
|------|-------------|--------------------|
| `S-01` to `S-12` | Passed the v0.1 review: no gradients, no icon cards, no fake stats, no emoji, no glass, Fraunces + Public Sans, no pills | Pass (not the problem) |
| `S-13` | Page `#F6F0E2` / surface `#FFFCF4` / `#EBE0C8` with rust accent `#B0331A` | **FAIL**: warm pair detected (cream surface + rust accent) |
| `S-14` | Fraunces 700 h1 at 76px at 1440, 0 images, 0 illustrations and 0 UI controls in the first 800px | **FAIL** at 1440 (hit); the h1 was 44px at 360, so it slipped by on phone width only |
| `S-15` | No product UI anywhere: the recipe box was described in copy only | **FAIL**: no selector where the product does its job |
| `S-16` | 0 images, 0 illustrations, 0 textures, 0 animated elements, 0 rendered product UI | **FAIL**: words and rules only |
| `S-17` | `section#how.how`: "Three steps, no recipe-box guilt." | **FAIL**: numbered 3-step list as the main proof |
| `S-18` | `div.plans`: two price cards, "The Box $0" and "Family Table $4/month" | **FAIL**: two plan cards side by side |
| `B-001` to `B-003` | No named idea sentence; nothing memorable beyond the cream-and-serif mood; no product on screen | **FAIL** |
| Measurable checks | Contrast 4.81:1, 0 of 76 fail; taps 0 of 19 fail, min 74x44; 200% zoom pass; 4 states reached; no overflow | Passed: it was safe, and still failed taste |

The v0.1 page is not kept as a folder in the repo; it remains in git history at `131c2e7`.

### Docs (PR #6)

- Root `README.md`: demo section, measured numbers, v0.1 honesty line and changelog link.
- `examples/potluck/README.md`: new after page, flow files, measured table, product demo checks, fonts and reproduce steps.
- `examples/potluck/FONTS.md`: Anton, Space Grotesk, Caveat and IBM Plex Mono for the after page; Inter for before.
- `examples/potluck/package.json`: removed the unused Fraunces and Public Sans packages.
- `gh-pages` was not touched.

## v0.1.0 - First release

- Nine agent commands (`constitution`, `design`, `clarify`, `direction`, `tasks`, `analyze`, `checklist`, `implement`, `review`) for Claude Code, Cursor and Codex, with templates, a `new_design.py` helper and a starter `tokens.css`.
- Constitution draft with slop rules `S-01` to `S-12` and accessibility floors.
- Paper Spoon before/after demo: a sloppy "before" page and an "after" page built through the flow (the page later re-graded above as "v0.1 output").
