# Design: Potluck landing page

> Design ID: 001 | Slug: potluck-landing | Status: clarified | Date: 2026-12-29 | Round 2 rewrite; round 4 reference pass 2026-12-30
> Flow: `design.md` -> `clarify` -> `direction.md` + `tokens.css` -> `tasks.md` -> `checklist.md` -> implement -> `review.md`
> This file says WHAT and WHY. No tech choices: no hex colors, no font names, no frameworks, no CSS libraries.

## 1. One-line brief

A one-page site for Paper Spoon, a family recipe box: a visitor must SEE the product work — the scanned handwritten card beside the typed recipe and the one-tap fix for the word the scan got wrong — then tap through cook mode and add a card to the demo box.

**Named idea (B-001):** The page that puts the stained handwritten card next to the typewritten recipe and lets you tap the word the scan got wrong before you start cooking.

## 2. Who it is for

- Primary person: an adult who has a stack of handwritten recipe cards from a parent or grandparent and keeps them in a drawer or a photo folder.
- What they already know: what a recipe card is, and that photos of cards are hard to read while cooking. They do not know what Paper Spoon is.
- What they need to see in 10 seconds: the scan and the typed copy side by side, the one wrong word held up for a tap, and the phone cook mode that follows.
- Context and device: likely a phone at the kitchen table, sometimes a laptop; the visitor is curious about the product, not shopping for a complex tool.

## 3. The feeling, in plain words

- An index-card workbench: cobalt blue table, white ruled index cards, a strip of yellow tape, crimson pencil marks, hard ink outlines and offset shadows.
- A shout and a conversation: heavy condensed display headings, plain sans body copy, one handwritten voice that belongs only to the scanned card, small mono labels like box tabs.
- The product is on the table, not described in a list: a real scan card, a real typed card with a tap-to-fix chip, a real phone running cook mode.
- Dry, specific, kitchen-table humor ("No pinching with floury fingers."), never a platform promise.

## 4. Real references (3, never invented) — B-004

| # | Reference (name + URL or exact product) | What is borrowed (layout / type / color / motion) | Why it fits this product | Do not take |
|---|------------------------------------------|---------------------------------------------------|--------------------------|-------------|
| 1 | Papier (https://www.papier.com) | Layout: stationery cards shown as physical paper objects: rounded card edges, ink outline and printed rules. | Paper Spoon sells a box of paper recipe cards, so the cards on the page must read as handled paper on a table, not as UI tiles. | Carousel-led hero, promotional badge rows, urgency messaging. |
| 2 | Teenage Engineering (https://teenage.engineering) | Layout and type: the product shown large and up front on a flat full-bleed colour field, with small technical labels that name its parts. | A recipe box is a small physical tool; giving the card pair, phone and box one flat band each with tab-like labels shows the objects themselves, not a feature list. | Near-black minimalism, cryptic product names, tiny text. |
| 3 | King Arthur Baking (https://www.kingarthurbaking.com) | Layout and color: recipe page order (title, ingredient list, then notes) with red as a separate accent for labels and rules, never for body text. | Cooks already read a recipe as title, ingredients, then note, and red should mark only the place to look (the wrong word, the note, an error). | Dense mega-nav, ads, long editorial articles. |

All three borrowed traits are visible on the after page; `direction.md` section 5 gives the exact selector or token for each. Nothing is copied: no reference's colors, fonts, copy or screenshots are reused.

## 5. Content

| CP ID | Where | Copy |
|-------|-------|------|
| CP-001 | Header | Wordmark: spoon mark + "Paper Spoon". Links: "See it work", "Cook mode", "Try the box". Action: "Start a box". |
| CP-002 | Hero | Kicker: "Paper Spoon · family recipe box". Headline: "Sunday sauce, saved from a smudged index card." |
| CP-003 | Hero | Lede: "Paper Spoon keeps Grandma Rose’s handwriting next to a typed recipe you can read at arm’s length. The one word the scan got wrong is held up for a tap." Actions: "Start a recipe box — free" / "See the fix in action". Fineprint: "Free for 25 cards. No card needed." |
| CP-004 | Scan card | Tab: "Scanned card" / "Card 014". Title: "Sunday Sauce". Line: "Grandma Rose · serves 6". Ingredients: "2 cans whole tomatoes", "1 onion, halved", "5 cloves garlic, smashed", "1 tbsp olive oil" (the "1 tbsp" boxed in a crimson dashed outline), "a little sugar, trust me". Note: "“Don’t rush it. Let it sit until the oil floats.”" Caption under the pair: "The demo recipe box: scanned card, typed copy, one fix. Sample content." |
| CP-005 | Typed copy card | Tab: "Typed copy". Status: "1 word to check" (after the tap: "Fixed"). Title: "Sunday Sauce". Meta: "Serves 6 · 3 hours on low". Same five ingredients with "1 tbs" highlighted (after the tap: "1 tbsp"). Chip tag "Scan read", chip text "Tap to fix “1 tbs” → “1 tbsp”" (after the tap: "Fixed to “1 tbsp”. Tap to undo."). Hint: "Tapping changes the typed copy and leaves the scan as written." |
| CP-006 | Cook mode | Kicker: "Cook mode". Heading: "Big type for wet hands. One tap to cross a step off." Lede: "Prop the phone on the counter. Cook mode sets the steps in large type and marks each one done when you tap it. No pinching with floury fingers." Progress: "0 of 4 steps done". Phone bar: "Cook mode" / "Sunday Sauce". Screen title: "Sunday Sauce", sub: "Serves 6 · 4 steps". Steps: "1 Warm the olive oil in a heavy pot.", "2 Add onion and garlic. Cook until soft.", "3 Add tomatoes and a pinch of sugar. Simmer low for 3 hours.", "4 Taste, add salt, and stir in the basil." Mark: "Done". Hint: "Tap a step when it is done." |
| CP-007 | The box | Kicker: "The box". Heading: "Every card goes in the same drawer." Lede: "Add a recipe link or a dish name. It lands as an index card you can fix, cook from, and hand to the family." Illustration caption: "Illustration: self-made SVG for this demo." Field label: "Recipe link or dish name". Placeholder: "https://… or “Sunday sauce”". Button: "Add to the box". Empty title: "The drawer is empty." Empty body: "Add a link or a dish name above. Your first card starts the box." |
| CP-008 | Price | Kicker: "Price". Heading: "Free for 25 cards. $4 a month when the whole family joins." Facts: "One bill for up to 5 people · unlimited cards · printable PDF export". Button: "Start a recipe box". Note: "No card needed for the free box. Paper Spoon is a demo product; prices are sample content." |
| CP-009 | Footer | Wordmark: "Paper Spoon". Line: "Made for kitchens, not feeds." Links: "See it work", "Cook mode", "Try the box", "Price". Copyright: "© 2026 Paper Spoon. Demo product built with Design Kit. Illustration: self-made SVG." |

## 6. Sections in order

| Order | Section | Priority | Job (one line) | Requirements |
|-------|---------|----------|----------------|--------------|
| 1 | Header | P1 | Name the product, give three jumps and one action. | CP-001, IX-010, IX-011 |
| 2 | Hero with the scan/type split | P1 | State the idea in one headline and show the scanned card beside the typed copy with the fix-a-word tap. | CP-002, CP-003, CP-004, CP-005, VR-001, VR-002, VR-003, VR-004, VR-005, VR-006, IX-001, IX-008, IX-009, ST-009 |
| 3 | Cook mode phone demo | P1 | Show the typed recipe working as a phone cook mode with tappable steps and progress. | CP-006, VR-007, IX-002, IX-008, IX-009, ST-008 |
| 4 | The box (illustration + demo form) | P1 | Show the self-made recipe-box illustration and let a visitor add a recipe to a sample box with empty, error, success and disabled states. | CP-007, VR-008, IX-003, IX-004, IX-005, IX-006, IX-007, IX-008, IX-009, ST-001, ST-002, ST-003, ST-004, ST-005, ST-006, ST-007 |
| 5 | Price | P2 | State one price sentence and one action, and mark prices as sample content. | CP-008, VR-009, IX-008, IX-009 |
| 6 | Footer | P2 | Repeat the links, the credit and the demo disclaimer. | CP-009, VR-011, IX-010, IX-011 |

If only P1 ships, the page still tells the whole story: promise, scanned vs typed tap-to-fix, cook mode, and a working box demo.

## 7. States

| ST ID | Part | State | What the person sees | Copy |
|-------|------|-------|----------------------|------|
| ST-001 | The box | Empty (default on load) | Dashed panel where the card list will be; no list rows. | "The drawer is empty." / "Add a link or a dish name above. Your first card starts the box." |
| ST-002 | The box | Error: empty submit | Error line under the form; field outlined in crimson; success line hidden. | "Nothing to add yet. Paste a recipe link or type a dish name." |
| ST-003 | The box | Error: short text | Error line under the form; field outlined in crimson. | "That is too short to be a link or a dish name. Check it and try again." |
| ST-004 | The box | Success: 1–2 cards | A list row appears: dish name or "Link from <host>", plus "Added just now · Not sorted yet". Success line under the list. | "Saved to your box: <title>." |
| ST-005 | The box | Disabled: 3 cards added | Submit button turns grey-blue with muted text and a not-allowed cursor; success line explains the demo limit. | "Saved to your box: <title>. The demo box holds 3 cards, so adding is off until you reload." |
| ST-006 | The box | Loading | n/a: adds locally with no network request and no wait. | n/a |
| ST-007 | The box | Field states | Placeholder in muted text; hover border in cobalt; focus-visible ring; invalid border in crimson; typing clears a visible error. | Placeholder: "https://… or “Sunday sauce”" |
| ST-008 | Cook mode | Step unchecked / checked | Step button outlined in light blue; checked step gets green border and green number disc, struck-through text and a "Done" mark. Progress text and bar follow. | "0 of 4 steps done" to "4 of 4 steps done"; bar 0% to 100% |
| ST-009 | Fix chip | Unfixed / fixed | Unfixed: `1 tbs` highlighted yellow with crimson underline; status "1 word to check" in crimson; yellow chip. Fixed: `1 tbsp`, green underline, green stamp, status "Fixed" in green, chip green and inverted, copy "Fixed to “1 tbsp”. Tap to undo." | "Tap to fix “1 tbs” → “1 tbsp”" / "Fixed to “1 tbsp”. Tap to undo." |

## 8. Interactions

| IX ID | Action | Trigger | Response | Keyboard / touch |
|-------|--------|---------|----------|------------------|
| IX-001 | Fix the wrong word | Click `#fix-chip` or press Space/Enter on it | `#typed-amount` switches "1 tbs" ↔ "1 tbsp"; status switches "1 word to check" ↔ "Fixed"; chip `aria-pressed` toggles; card gets `.is-fixed`; chip text and underline color change. The scan card never changes. | Native button; min-height 44px. |
| IX-002 | Mark a cook step done | Click a `.cook-step` or press Space/Enter | Step `aria-pressed` toggles; checked style (green border, struck text, "Done" mark); `#cook-progress` text and `#cook-bar` width update. | Native buttons in a group labelled "Cook mode phone demo". |
| IX-003 | Add a card | Submit the form with a valid link or a dish name of 3+ characters | The box list gains a row, the field clears, the empty panel hides, the success line shows, any error hides, focus stays in the field. | Enter in the field submits; the button is at least 44px tall. |
| IX-004 | Reject an empty submit | Submit with an empty field | Error ST-002 appears, the field is marked invalid, focus returns to the field, success hides. | Works with Enter and with the button. |
| IX-005 | Reject a short entry | Submit with 1–2 characters that are not a link | Error ST-003 appears, the field is marked invalid, focus returns to the field. | Works with Enter and with the button. |
| IX-006 | Clear the error | Type in the field while an error is visible | Error hides and the invalid mark is removed. | Any key that changes the value. |
| IX-007 | Turn off adding | Add the third card | The submit button becomes disabled; the success line explains the demo limit. | The disabled button cannot be activated by click, Enter or Space. |
| IX-008 | Button feedback | Hover or press a button, chip or step | Yellow buttons and the fix chip shift up 1px on hover with a darker yellow and drop 1px with no shadow when pressed; cook steps get a cobalt border on hover and a paper fill on press. | Applies to pointer and touch press. |
| IX-009 | Keyboard focus | Tab through the page | Every link, button and field shows a 3px focus outline with a 3px offset: cobalt on light and yellow bands, butter yellow on cobalt, ink and footer bands. | Focus order follows the page order. |
| IX-010 | In-page links | Activate the wordmark, a header action, a hero action, a nav link or a footer link | Instant jump to the matching section: top, the scan/type demo, cook mode, the box or the price. No link points to a missing section. | Anchor targets are reachable by keyboard. |
| IX-011 | Link feedback | Hover or press a nav link, footer link, wordmark or the hero text link | Nav link gets a deep-cobalt fill and yellow text on hover, ink fill on press; footer link text turns yellow; wordmark and hero text link turn yellow or white on hover and soft blue on press. | Pointer and touch press. |

## 9. Requirements

### Visual (VR)

| ID | Priority | Requirement |
|----|----------|-------------|
| VR-001 | P1 | The hero is two columns at 900px and wider: copy on the left (slightly narrower), the scan/typed card pair on the right. Below 900px it is one column with the copy first and the cards stacked second. |
| VR-002 | P1 | Index-card workbench palette: cobalt bands, cool paper page, white cards, ink text, butter yellow actions and cook band, crimson marks only. No cream page with a rust accent, no purple or blue gradient, no glass blur, no near-black page background. |
| VR-003 | P1 | Four type roles: heavy condensed display sans for headings and wordmark, plain sans for body and controls, handwriting only on the scanned card, small mono uppercase labels. |
| VR-004 | P1 | All headings, paragraphs and list items are left-aligned. No text on the page uses centered alignment except button labels inside their own box. |
| VR-005 | P1 | The scanned card looks like a physical index card: white card, 2px ink outline, 16px radius, hard offset cobalt shadow, yellow tape strip at the top, crimson top rule, handwriting, a crimson dashed box around "1 tbsp", a blue stain ring and a crimson rule beside the note. |
| VR-006 | P1 | The typed card is a white index card with a hard yellow offset shadow; at 900px and wider it overlaps the scan card by 16px and sits slightly lower, tilted 1.1 degrees. `1 tbs` is highlighted yellow with a crimson underline; the fix chip is a full-width yellow button with a hard ink shadow and a "Scan read" tag. |
| VR-007 | P1 | Cook mode is a full-bleed butter yellow band: copy on the left with the mono progress line, a phone mock on the right (ink frame, cobalt top bar, white screen, cobalt progress bar, four step buttons with round yellow number discs). |
| VR-008 | P1 | The box is a paper band: at 900px and wider, intro and the self-made SVG illustration on the left, the white form panel with a cobalt offset shadow on the right. The empty state is a dashed box. Error lines are crimson, success lines are green. |
| VR-009 | P2 | The price band is full-bleed ink with one white price sentence, a yellow facts line, one large yellow button and a sample-content note. No plan cards. |
| VR-010 | P1 | Motion: scan and typed cards and the phone rise in once on load (420ms, ease-out, 80ms stagger on the typed card); the fix and a done step get a 240ms stamp. Hover and press feedback is 140ms. `prefers-reduced-motion: reduce` turns all of it off. |
| VR-011 | P2 | Kickers are IBM Plex Mono uppercase labels in yellow on cobalt and ink, cobalt on paper and yellow bands. The footer is a deep-cobalt band with a 2px ink top rule, white wordmark, yellow link hover and a soft-blue copyright line. |

### Content (CP)

| ID | Priority | Requirement |
|----|----------|-------------|
| CP-001 | P1 | Header copy is exactly the wordmark "Paper Spoon", links "See it work", "Cook mode", "Try the box", and action "Start a box". |
| CP-002 | P1 | Hero kicker and headline are exactly CP-002 in the Content table. |
| CP-003 | P1 | Hero lede, actions and fineprint are exactly CP-003 in the Content table. |
| CP-004 | P1 | The scanned card shows exactly CP-004: tabs, title, line, five ingredients with "1 tbsp" boxed, note and the caption under the pair. |
| CP-005 | P1 | The typed copy card shows exactly CP-005: tab, status, title, meta, five ingredients with "1 tbs", chip and hint, including both chip/status texts for unfixed and fixed. |
| CP-006 | P1 | Cook mode shows exactly CP-006: kicker, heading, lede, progress, phone bar, title, sub, four steps, mark and hint. |
| CP-007 | P1 | The box section shows exactly CP-007: kicker, heading, lede, illustration caption, form label, placeholder, button, empty title and empty body. |
| CP-008 | P2 | Price shows exactly CP-008: kicker, heading, facts, button and note. |
| CP-009 | P2 | Footer shows exactly CP-009: wordmark, line, four links and copyright. |

### Interaction (IX)

| ID | Priority | Requirement |
|----|----------|-------------|
| IX-001 | P1 | The fix chip toggles the typed amount, status, chip text and pressed state; the scan card text never changes. |
| IX-002 | P1 | A cook step toggles done; progress text and bar width follow; all four can be done. |
| IX-003 | P1 | A valid submit adds a card, clears the field, hides the empty state and shows the success line; focus stays in the field. |
| IX-004 | P1 | An empty submit shows the ST-002 error, marks the field invalid and returns focus to the field. |
| IX-005 | P1 | A short non-link submit shows the ST-003 error, marks the field invalid and returns focus to the field. |
| IX-006 | P1 | Typing while an error is visible clears the error and the invalid mark. |
| IX-007 | P1 | Adding the third card disables the submit button and extends the success line with the demo limit. |
| IX-008 | P1 | Buttons, the fix chip and cook steps show hover and pressed feedback. |
| IX-009 | P1 | Every link, button and field shows a 3px focus outline with a 3px offset in a color that contrasts with its band. |
| IX-010 | P1 | In-page links jump to the top, the scan/type demo, cook mode, the box or the price; no link points to a missing section. |
| IX-011 | P1 | Nav links, footer links, the wordmark and the hero text link change color or fill on hover and pressed states. |

### States (ST)

| ID | Priority | Requirement |
|----|----------|-------------|
| ST-001 | P1 | On load the box shows the empty state and hides the list and success line. |
| ST-002 | P1 | An empty submit shows the ST-002 error line. |
| ST-003 | P1 | A short non-link submit shows the ST-003 error line. |
| ST-004 | P1 | A successful add shows the card row and the success line. |
| ST-005 | P1 | After 3 cards the submit button is disabled and shows the limit line. |
| ST-006 | P1 | Loading state: n/a because the demo box adds cards locally with no network request. |
| ST-007 | P1 | The field shows placeholder, hover, focus-visible and invalid states; typing clears a visible error. |
| ST-008 | P1 | Cook mode shows unchecked and checked steps, saved progress line and bar. |
| ST-009 | P1 | The fix chip shows unfixed and fixed states with status, underline color and chip copy. |

## 10. Success checks (measurable)

- [ ] Text contrast is at least 4.5:1 against its background (3:1 for text 24px+ or 19px+ at weight 700).
- [ ] No sideways scroll at 360px wide and at 1440px wide.
- [ ] Every tap target is at least 44x44px at 360px wide.
- [ ] Empty, error, success and disabled states are shown and readable.
- [ ] Text stays readable at 200% zoom; no clipped or hidden text.
- [ ] Clicking the fix chip turns "1 tbs" into "1 tbsp" and the status into "Fixed".
- [ ] Two cook steps tapped move the progress to "2 of 4 steps done" and the bar to 50%.
- [ ] At 360px wide the header links and form wrap inside the viewport (scrollWidth equals 360).
- [ ] At 1440px wide the scan card and typed card sit side by side without clipping words.
- [ ] Zero slop findings under S-01 to S-24 (S-19 to S-24 n/a: landing page) and all bar rules B-001 to B-005 answered with evidence.
- [ ] Console errors and failed requests are 0 at both widths.
- [ ] The lowest text contrast ratio on the page is at least 4.5:1 and zero text nodes fail.

## 11. Open taste gaps

None.

## 12. Out of scope

- No real accounts, upload, scanning, storage or network requests. The demo box is a local list of 3 cards.
- No testimonials, customer counts, ratings or logos.
- No dark mode, no blog, no extra pages, no cookie banner, no newsletter form.
- No build step and no framework: static files only.

## 13. Clarifications

### 2026-12-29 (round 2)

Q1: The v0.1 after page passed review and the owner called it "lowkey garbage". What changes in the brief?
A1: The page must show the product working, not describe it. The hero is now a working scan-card + typed-copy pair with a fix-a-word tap; cook mode is a working phone mock; the box form stays. The one price statement replaces the two plan cards and the 1-2-3 list is gone.

Q2: How much can the demo box hold, and what does a saved card look like?
A2: The box holds 3 cards. Each saved card is a plain text row with the dish name (or "Link from <host>" for a link) and the meta line "Added just now · Not sorted yet". After the third card, adding turns off until reload, and the success line says so.

Q3: Is the cook step and fix-chip state saved anywhere?
A3: No. Like the box list, both are in-memory demo state and reset on reload. No loading states exist because nothing is fetched.
