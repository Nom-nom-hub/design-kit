# /designkit.review

Open the running page or app screen in a real browser, screenshot it at 360px and 1440px, grade it against the constitution (the bar to clear, the references, the copy pass, the slop list and the measurable checks), and save `review.md`. FAIL means fix and re-review until PASS.

## What it reads

- `.designkit/memory/constitution.md` (the version being graded)
- `designs/NNN-slug/design.md`, `direction.md`, `tokens.css`, `tasks.md`, `checklist.md`
- `.designkit/templates/review-template.md`
- The running page or app (local dev server or file URL).

## What it writes

- `designs/NNN-slug/review.md`
- `designs/NNN-slug/review-360.png` and `designs/NNN-slug/review-1440.png`: full-page screenshots of the current build, 360 and 1440 CSS px wide at device pixel ratio 1.
- If the verdict is FAIL: fixes in the app files under `implement`'s token rules, a ticked `tasks.md`, then a full re-review that overwrites the screenshots and `review.md`. Never keep a stale PASS.

## Hard rules

- Grade the running page or app, not the source. Open it in a real browser (headless Chromium is fine). Wait for fonts and network idle before measuring or screenshotting. If it does not run, say why and stop; do not guess.
- Take fresh screenshots after every code change and save them in the design folder with the exact names above. Never reuse an old screenshot.
- Measure, do not estimate:
  - Horizontal overflow at 360 and 1440: `document.documentElement.scrollWidth` against the viewport width.
  - Tap targets at 360: every visible `a[href]`, `button`, `input`, `select`, `textarea`, `summary` and `[role=button]` is at least 44x44 CSS px. List each failure with its measured size.
  - Text contrast for every visible text node against its real background (worst color if the background is a gradient): body text at least 4.5:1; text at 24px+, or 19px+ bold, at least 3:1. Report the lowest ratio and every failure.
  - 200% zoom: zoom the page to 200% (CSS zoom 200% on the root at 1440px wide, or an equivalent real zoom) and check for sideways scroll and clipped text.
  - Console errors and page errors at both widths: must be 0. Record any that happen.
  - States: empty, loading, error, disabled and success states are visibly shown and reachable (interact with the controls if needed). Name the control that reaches each one.
  - Dead controls: use every button, link, tab, toggle, menu item and icon button at least once and record what visibly changes. Any control that does nothing is a dead control (`S-21`, CRITICAL).
- Bar to clear (constitution section 5): answer BOTH questions in `review.md` section 2, in plain sentences a stranger can check:
  - "What is the one thing you remember?"
  - "Where does the page show the product doing its job?"
  Each answer MUST name a concrete element, state, selector or measured value on the running page, and the second answer MUST point at a rendered UI, product output or live demo that does the product's main job. On an app screen that is the working app itself. Also quote the `Named idea (B-001)` sentence from `direction.md` and check that the page actually delivers it. An empty answer, a missing named idea, a restatement of the brief, or a mood word alone ("clean", "warm", "modern", "editorial", "minimal", "bold", "beautiful", "sleek", "polished", "elegant", "tasteful", "premium", "cozy", "refined", "calm") is a CRITICAL finding (`B-003`, or `B-001` when the named idea is missing) and the verdict is FAIL. If the review cannot point at a selector where the product does its job, that is `B-002` and `S-15`, CRITICAL.
- Reference check (`B-004`): list every reference from `direction.md` section 5. Each MUST be a named real site or product with a working URL or exact product name, a specific borrowed trait (layout, type, color or motion), and a reason it fits this product. For each, name the selector, token or layout on the running screen where the borrowed trait shows. A missing second reference, an unnamed or generic reference ("clean and modern", "SaaS dashboards", "Dribbble"), a reference with no borrowed trait, or one with no fit reason is CRITICAL (`B-004`) and the verdict is FAIL. If the screen silently drops a borrowed trait, record it as a finding and explain.
- Copy pass (`B-005`): read every visible string on the running screen and in the DOM, including placeholders, aria-labels, error messages, empty states, menu items, buttons, tabs, table headers, units and dates. Check:
  - No lorem ipsum, filler ("unlock the power of", "take it to the next level", "seamlessly", "elevate", "revolutionize"), "coming soon" copy, or placeholder names ("Acme", "John Doe", "Item 1", "Company Name") unless the product sells templates.
  - Every button, tab, toggle and menu item label names what happens when it is used ("Add invoice", "Move to airborne", "Save note"). Vague labels ("Submit", "Continue", "Get started", "Learn more", "Click here", "OK", "Go", icon buttons with no name) where a real verb exists are a finding.
  - Use the control and compare: does the label match the action that really happens? A label that promises something else (for example "Send invoice" that only saves a draft) is a CRITICAL finding.
  - Every headline names one concrete thing. A headline that could sit on any product in the category is a finding.
  - Every number, price, count and claim is true, computed from the data on screen, or marked as sample content. Invented numbers are a CRITICAL finding (`S-03`, `B-005`).
  - A copy finding is a review failure: CRITICAL for filler, a label that does not match the action, or an invented number; HIGH for a vague label. Either makes the verdict FAIL.
- App-screen checks (for web app screens, desktop app windows and mobile app screens; skip with "n/a: landing page" on a landing page):
  - App type and chrome (`S-23`): name the type. A desktop app MUST have a real window title bar, working minimize/maximize/close window controls and a menu bar, and MUST NOT copy a website's marketing left rail. A web app has a workspace top bar. A mobile app has a bottom tab bar (or equivalent thumb bar) with 44px+ targets at 360px. No marketing hero, marketing footer or landing-page section gaps inside the workspace.
  - Density (`S-23`): measure workspace body text (13-16px), workspace headings (18-28px), h1 (40px or less inside the app) and table/list row heights (32-48px in a desktop app). Record the measured values.
  - Fake chrome (`S-19`): a web page or mobile app with a fake browser bar, fake title bar, fake traffic-light dots or fake device status bar is CRITICAL.
  - Static mock (`S-24`): every app screen has a real task and at least one working control in the first viewport that changes visible data or state. Name the control, what it changes and the before/after value.
  - Lists, tables and forms (`S-22`): for every list, table and form, record how each of empty, loading, error, disabled and success is reached, with the selector and the copy shown. A missing state where it can occur is CRITICAL; "n/a: reason" is allowed only when the state cannot exist.
  - Stat-card rows (`S-20`): a row of 3 or more equal cards with big numbers as the main content is CRITICAL. A total or count as one line of text is fine.
- Slop scan: check EVERY rule `S-01` to `S-24` (all three families) plus any extra `S-25`+ in the constitution and cite the rule number in the report. Use the screenshots plus computed styles:
  - First family (`S-01` to `S-12`): gradient backgrounds (`background-image` on the hero), 3-card rows, stat-number rows, emoji in headings and controls (Unicode emoji ranges), `text-align: center` share, `backdrop-filter`, resolved font families on headings vs body, `background-clip: text` wordmarks, filler phrases from `S-09`, stock-style art (`S-10`), Tailwind default palette hex values (`S-11`), pill eyebrow badges (`S-12`).
  - Second family (`S-13` to `S-18`): computed background and accent colors for the cream/off-white/beige + rust/terracotta/burnt-orange pair (`S-13`); h1 font size and family (serif or not) and whether the first 800px has a visual anchor: image, drawn illustration or product UI control (`S-14`); rendered product UI on the page doing the product's main job with real content and a visible control or state (`S-15`); counts of images, drawn illustrations (SVG with role `img` or 96px+), rendered product UI, texture layers and keyframe animations (`S-16`); a "How it works" or "Three steps" numbered list of exactly 3 plain items with no product UI inside (`S-17`); two price cards side by side, each with a price, a short list and its own button (`S-18`).
  - Third family (`S-19` to `S-24`): fake title bar, browser bar or status bar (`S-19`); rows of 3+ equal big-number stat cards as the dashboard (`S-20`); dead controls from the click-through above (`S-21`); each list, table and form state from the app-screen checks (`S-22`); marketing chrome, density and app-type chrome from the app-screen checks (`S-23`); a static mock with no working task control in the first viewport (`S-24`).
  A slop rule that is present is a CRITICAL finding, even if it looks fine. On a landing page, `S-19` to `S-24` are marked "n/a: landing page" only when no app screen is present.
- Constitution check: every rule ID in the constitution (`C-###`, `B-###`, `A-###`, `S-###`) gets Pass or Fail with evidence (measured value, selector or screenshot observation).
- Severity:
  - CRITICAL: a slop rule hit (`S-###`), a bar rule hit (`B-###`), a reference finding (`B-004`), a copy finding for filler, a label that does not match the action, or an invented number (`B-005`), a constitution MUST or MUST NOT violation, body text contrast below 4.5:1, sideways scroll at 360, missing main action, console error, broken, dead or missing required control or state, fake app chrome.
  - HIGH: tap target below 44px, 200% zoom clipping or sideways scroll, missing hover/focus/disabled state, large-text contrast below 3:1, layout break at 360 or 1440, a vague control label (`B-005`).
  - MEDIUM: inconsistency with `direction.md`, weak copy, minor crowding, missing evidence.
  - LOW: nit or typo.
- Verdict: PASS only when there are zero CRITICAL and zero HIGH findings. Any CRITICAL or HIGH means FAIL.
- Fix and re-review loop: if FAIL, apply the fixes (tokens only, no new ad-hoc values), tick the affected tasks in `tasks.md`, then run the whole review again from a fresh browser load. Repeat until PASS. If a fix needs a new token, add it to `direction.md` and `tokens.css` first. If the page fails the bar to clear because the whole direction is a safe, product-free template, do not polish it: the fix is to return to `direction` and build around the named idea and a visible product UI. If it fails `B-004` or `B-005`, do not rename your way past it: return to `design` and `direction` for real references and real copy, then rebuild the strings and layout.
- Do not soften a FAIL because the rest looks good, and do not write PASS with an open CRITICAL or HIGH.
- Keep the report tight: tables, measured numbers, evidence. No praise padding.

## Steps

1. Read the constitution, design and direction. Note the constitution version, its bar rules and its slop rules. Copy the `Named idea (B-001)` sentence and the reference table (`B-004`).
2. Start or find the running page or app. In a real browser at 360 and 1440: load, wait, screenshot, measure overflow, tap targets, contrast, 200% zoom, console errors, state visibility, motion and the slop signals. Identify the app type (landing page, web app screen, desktop app window, mobile app screen).
3. Answer the bar-to-clear questions from what the running screen shows, naming selectors and states. Fill the bar table. On an app screen, run the app-screen checks (chrome, density, working controls, states per list/form).
4. Run the reference check (`B-004`) and the copy pass (`B-005`): click through every control and record the visible result; quote the label and the real outcome.
5. Fill the slop table: every rule `S-01` to `S-24` (plus any `S-25`+), each Pass or Fail with evidence. Fill the constitution table: every rule ID.
6. Write findings by severity with evidence and fixes. Set PASS or FAIL using the rule above.
7. If FAIL: fix the findings under `implement`'s rules, then repeat steps 2 to 6. New screenshots overwrite the old ones and `review.md` describes the final build.
8. If PASS: finish and report the verdict, the two bar answers, the references checked, the copy pass result, the lowest contrast ratio, any remaining MEDIUM or LOW findings, and the screenshot paths.

## Done When

- `review-360.png` and `review-1440.png` exist in the design folder and come from the final build (newer than the last code change).
- `review.md` has a verdict; section 2 quotes the named idea from `direction.md`, answers both bar-to-clear questions with concrete evidence, lists the named references checked (`B-004`) and records the copy pass (`B-005`); the measured checks table has real numbers at both widths; the slop table cites every rule `S-01` to `S-24` (plus any `S-25`+); the constitution table lists every rule ID; and findings are listed by severity with evidence and fixes.
- App screens also record app type, chrome, density measurements, every working control click result, and how each list/table/form reaches its states (`S-19` to `S-24`).
- The verdict follows the rule: FAIL if any CRITICAL or HIGH, PASS only when both are zero. A generic or empty bar answer, a broken reference check or a copy finding is never a PASS.
- If the first pass failed, fixes were applied and the review was rerun to a final verdict.
- No raw values were added outside `tokens.css`.
