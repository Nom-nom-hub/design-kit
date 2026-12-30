# Design Constitution

> Version: 3.0.0 | Ratified: 2026-12-29 | Last amended: 2026-12-30
> Status: Ratified for Paper Spoon, the family recipe box landing page (website / landing page). Baseline rules A-001 to A-008, B-001 to B-005 and S-01 to S-24 are kept unchanged; S-19 to S-24 are app-screen rules and are n/a on this landing page.
> This file holds the project's look rules. `design`, `direction`, `analyze`, `implement` and `review` read it. `review` grades every page against it.

## How this file changes

- Rules have stable IDs: `C-###` core principles, `B-###` the bar to clear, `A-###` accessibility floors, `S-###` slop list. Do not renumber existing IDs.
- Each rule uses MUST, MUST NOT, or SHOULD. A MUST is graded in the constitution check gate in `direction.md` and in `review.md`.
- Version uses semantic versioning: MAJOR = a rule is removed or reversed; MINOR = a rule is added; PATCH = wording only.
- First ratification is 1.0.0. Every change updates **Last amended**, bumps **Version**, and adds a row to the Amendment log.
- Rules must be checkable. No "modern", "clean", "sleek" or "beautiful" without a number or a test.
- The baseline slop rules `S-01` to `S-24` must stay. Add project-specific rules as `S-25`, `S-26`, ...
- The bar rules `B-001` to `B-005` must stay.

## 1. Core principles

- `C-001` MUST show the product's real content AND the product doing its job in the first viewport: for Paper Spoon, the scanned handwritten card beside the typed recipe with the working fix-a-word tap (and the cook-mode phone right after). No abstract art, no stock photos, no all-text hero.
- `C-002` MUST use the index-card workbench palette: cobalt `#1B3FA0` bands, cool paper `#F2F5FC`, butter yellow `#FFD23F` for primary actions and the cook band, ink `#101A33` for text, crimson `#C42135` for marks only (rules, the dashed wrong word, error text). MUST NOT use a cream or beige page with a rust or terracotta accent, purple or blue gradients, glass blur panels or a near-black page background.
- `C-003` MUST keep headings and body copy left-aligned, with paragraphs capped at a 34rem measure.
- `C-004` MUST use the four type roles: Anton for display headings, Space Grotesk for body and controls, Caveat only for the handwritten scan, IBM Plex Mono for small labels. Never Inter; never one editorial serif for the whole display voice.

## 2. Design defaults

- Color: cobalt bands (`#1B3FA0`, deep `#10265F`), cool paper page (`#F2F5FC`), white index cards (`#FCFDFF`), ink (`#101A33`), butter yellow actions and cook band (`#FFD23F`), crimson marks (`#C42135`, never text on yellow), success green (`#1B6B45`). No pure `#000000`; white only as `--color-on-cobalt` on cobalt, ink, red and success fills.
- Type: Anton 400 display; Space Grotesk 400 and 600 body and controls; Caveat 700 scan card only; IBM Plex Mono 500 labels. Body 17px; nothing smaller than 12px.
- Spacing: 4px base unit. Section padding 48px to 88px. Paragraphs capped at 34rem. Radius: 6px controls, 10px small panels, 16px cards and panels, 34px phone frame.
- Hard offset shadows (`6px 6px 0`, `8px 8px 0`) instead of soft glows; 2px ink outlines; 3px red index rules.
- Motion: entrance once on load (cards 420ms, phone 420ms), 140ms hover/press feedback, 240ms progress bar and a 240ms stamp on state change. No loops, no parallax. `prefers-reduced-motion: reduce` turns all transitions and animations off.
- Illustration: self-made inline SVG with a visible credit; no stock art.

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

These patterns make a site look like generic AI output. `review` checks every rule and cites the rule number. A FAIL here is CRITICAL unless it appears in the approved violations table of direction.md.

<!-- Three families: S-01 to S-12 are the loud AI defaults; S-13 to S-18 are the "tasteful" defaults;
     S-19 to S-24 are the app-screen defaults (n/a on this landing page, which has no app screen). -->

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
| S-13 | MUST NOT ship the cream + terracotta "warm" palette as the default. | A large cream, off-white or beige background (HSL hue 25-70, saturation 6-100%, lightness 84-98%) together with a rust, terracotta or burnt-orange accent (HSL hue 4-32, saturation 40-90%, lightness 26-58%) on buttons, links, labels or rules. Both together are the tell; check computed background and accent colors. |
| S-14 | MUST NOT put an oversized editorial serif hero over a plain background with no visual anchor. | An h1 at 56px or larger in a serif family (the stack ends in `serif`, not `sans-serif`) on a flat background, where the first 800px of the page has no image, no drawn illustration and no product UI control (button, input, select or textarea outside the header). A big serif headline and a button on an empty field is slop. |
| S-15 | MUST NOT ship a product landing page that never shows the product working. | The page only describes the product in copy. No rendered product screen, UI mock or live demo shows the product's main job with real sample content and at least one visible control or state in the first two viewports. Stock photos and abstract art do not count. If you cannot name a selector where the product does its job, it is a fail. |
| S-16 | MUST NOT make the entire look out of words and rules. | Only type, borders, hairlines and flat color fills: 0 images, 0 drawn illustrations (SVG with role `img` or 96px+), 0 rendered product UI, 0 texture or pattern layers, and 0 keyframe animations (color-only hover transitions do not count). If removing the words leaves an empty page, it is slop. |
| S-17 | MUST NOT use a numbered 1-2-3 "how it works" list as the main proof. | A section headed "How it works" or "Three steps" that is an ordered list or row of exactly 3 numbered items, each a short title and a line of copy, with no product UI, image or demo inside it. Steps that only explain the product in words are not proof. |
| S-18 | MUST NOT use two pricing cards side by side as the pricing section. | Exactly 2 equal plan cards in one row at desktop width (stacked on phone), each with a price, a short feature list and its own button, usually "Free" next to "Pro" or "Family" with one card highlighted. Count the cards that contain a price and a button. |
| S-19 | MUST NOT put fake or decorative chrome on a screen. | A web page or mobile app with a fake browser bar, fake window title bar, fake traffic-light dots, fake address bar or fake device status bar that does nothing. Only a desktop app gets window chrome, and it must be real (`S-23`). Check the DOM: `[data-titlebar]`, `[data-window-controls]` or a traffic-light dot cluster outside a desktop app window is a hit. |
| S-20 | MUST NOT use rows of big stat cards as the dashboard. | Three or more equal cards in one row, each with a large number (24px+) and a label, as the first or main content of an app screen. A total or count as one line of text beside the list is fine. Check the first two viewports for a row of 3+ equal cards with big numbers. |
| S-21 | MUST NOT ship dead controls. | A dead control: any visible button, link, tab, toggle, menu item or icon button that does nothing when used: `href="#"`, a click that changes nothing visible, a menu item with no effect, a "coming soon" control, or a disabled primary button hiding a missing feature. Every control does what its label says and shows a visible result. If it cannot work, remove it. |
| S-22 | MUST NOT ship a list, table or form without its states. | A list or table with no designed empty state (one that teaches the first step), or no loading or error state where a real wait or request can occur; a form with no inline error, no busy or disabled state while it works, or no success outcome. States must be reachable on the running screen, not commented out. Write "n/a: <reason>" only when a state cannot occur, for example a list with no wait and no request. |
| S-23 | MUST NOT use marketing-site chrome or density inside an app screen. | Hero headline, marketing footer, landing-page section gaps (64px+), centered pitch columns, or marketing feature cards inside the workspace; workspace body text outside 13-16px, workspace headings over 28px, h1 over 40px, or table rows outside 32-48px in a desktop app. Chrome must fit the app type: a desktop app has a real title bar, working window controls and a menu bar; a web app has a workspace top bar; a mobile app has a bottom tab bar (or equivalent thumb bar) with 44px+ targets at 360px. Never copy a website's marketing left rail into a desktop app. |
| S-24 | MUST NOT ship a static app mock. | An app screen you can only look at: every control is decorative, or the list, form or settings cannot change. Every app screen has a real task and at least one working control in the first viewport whose action changes visible data or state (filter, add, edit, toggle, move, save). Read-only is fine for a report screen only when the task itself is reading the report. |

S-01 to S-12 are the loud AI defaults; S-13 to S-18 are the "tasteful" defaults that slip past a list that only bans the loud ones. A page can pass S-01 to S-12 and still be taste-free: that is what happened to the v0.1 after page. S-19 to S-24 are the app-screen defaults; on this landing page they are n/a: there is no app screen, only the landing page and its in-page product demos.

## 5. The bar to clear

A page is not done when the slop list is clean. It must also clear this positive gate. `review` answers it in `review.md` section 2; `direction.md` section 1 records the named idea; `checklist` asks it in CL-02 and CL-03.

- `B-001` MUST: Every screen has ONE named idea that its direction was built around, written in `direction.md` section 1 as one sentence a stranger could repeat: "The page that ...". One idea, not a list of qualities. It names something a person can see on the screen (a visual, a working control, a layout), never a mood.
- `B-002` MUST: The screen shows the product doing its job: a rendered UI, product output or live demo with real sample content, visible in the first viewport (or immediately after the copy at phone width). Text that describes the product is not the product.
- `B-003` MUST: `review.md` answers both questions with visible evidence: "What is the one thing you remember?" and "Where does the page show the product doing its job?" Each answer names a concrete element, state or interaction on the running page, with a selector or measured value. An empty answer, a restatement of the brief, or a mood word alone ("clean", "warm", "modern", "editorial", "minimal", "bold", "beautiful", "sleek", "polished", "elegant", "tasteful", "premium", "cozy", "refined", "calm") is a CRITICAL FAIL.
- `B-004` MUST: `design.md` and `direction.md` cite at least TWO named real reference sites or products. Each reference gives the name and a working URL (or the exact product and platform, for example "Things 3 for Mac"), what is specifically borrowed (at least one of layout, type, color or motion, with the exact trait), and one sentence on why it fits this product. Generic or unnamed references ("clean and modern", "SaaS dashboards", "Dribbble inspiration", "Apple-like", "minimal"), a reference with no borrowed trait, or a reference with no fit reason is a CRITICAL FAIL in `direction` and `review`. The review checks that each borrowed trait is visible on the running screen, or notes why it was dropped.
- `B-005` MUST: Copy pass. Every visible word is real copy for this product: no lorem ipsum, no filler ("unlock the power of", "take it to the next level", "seamlessly", "elevate"), no placeholder names ("Acme", "John Doe", "Item 1", "Company Name") unless the product sells templates, and no "coming soon" filler. Every button, tab, menu item and control label names what happens when it is used ("Add invoice", "Move to airborne", "Save note"), never a vague "Submit", "Continue", "Get started", "Learn more", "Click here" or "OK" where a real verb exists. Every headline names one concrete thing. Every number, price, count and claim is true, computed from the data on the screen, or marked as sample content. A copy finding (filler text, a vague label, a label that does not match the action, an invented number) is a review failure: CRITICAL for filler, a label that does not match the action, or an invented number; HIGH for a vague label. Either one makes the verdict FAIL.

## 6. Amendment log

| Version | Date | Change | By |
|---------|------|--------|----|
| 1.0.0 | 2026-12-29 | Ratified for the Paper Spoon demo. Core principles and design defaults filled; accessibility floors A-001 to A-008 and slop list S-01 to S-12 kept as written. | Teck |
| 3.0.0 | 2026-12-30 | Added slop family 3 (S-19 to S-24, n/a on this landing page), named references B-004 and copy pass B-005. Paper Spoon's page, palette and type are unchanged. | Teck |
| 2.0.0 | 2026-12-29 | Round 2 after a taste-free v0.1 pass. Added slop family 2 (S-13 to S-18) and the positive gate B-001 to B-003. Reversed the palette and type defaults (C-002, C-004) from cream + brick red + Fraunces to cobalt + butter yellow + Anton/Space Grotesk/Caveat/IBM Plex Mono, and anchored C-001 on the working scan/type/fix demo. | Teck |
