# Design: Potluck landing page

> Design ID: 001 | Slug: potluck-landing | Status: clarified | Date: 2026-12-29
> Flow: `design.md` -> `clarify` -> `direction.md` + `tokens.css` -> `tasks.md` -> `checklist.md` -> implement -> `review.md`
> This file says WHAT and WHY. No tech choices: no hex colors, no font names, no frameworks, no CSS libraries.

## 1. One-line brief

A one-page site for Paper Spoon, a family recipe box: it must make a visitor understand that Paper Spoon keeps handwritten family recipe cards safe and readable, then let them add a recipe to a sample box on the same page.

## 2. Who it is for

- Primary person: an adult who has a stack of handwritten recipe cards from a parent or grandparent and keeps them in a drawer or a photo folder.
- What they already know: what a recipe card is, and that photos of cards are hard to read while cooking. They do not know what Paper Spoon is.
- What they need to understand in 10 seconds: Paper Spoon turns a photo of a handwritten card, or a recipe link, into a card in one family box that you can cook from and share.
- Context and device: likely a phone at the kitchen table, sometimes a laptop; the visitor is curious about the product, not shopping for a complex tool.

## 3. The feeling, in plain words

- A paper recipe card from an index box: ruled lines, a fixed outline, a small offset shadow, one red rule next to a handwritten note.
- A kitchen table in daylight: warm cream paper, dark brown-black ink, one brick-red accent, no glow.
- A printed cookbook page: large serif headings, section labels with a rule above them, left-aligned text in a narrow measure.
- Calm and direct: the page talks about one grandmother's Sunday sauce, not about a platform.

## 4. Real references (2 to 3, never invented)

| # | Site (real URL) | Take | Do not take |
|---|-----------------|------|-------------|
| 1 | https://ghost.org | One product promise set in large serif type on a plain light background, with one primary action in a contrasting color. | The multi-product mega-menu, dark footer blocks and newsletter bar; too many paths for one landing page. |
| 2 | https://www.papier.com | Stationery shown as physical paper objects with visible card edges and warm paper tones around the product. | The carousel-led hero, promotional badge rows and urgency messaging. |
| 3 | https://press.stripe.com | Editorial serif titles, hard-edged cards with a visible border and an offset shadow, section labels with a rule above them, left-aligned text. | The dark near-black page background and the book-cover grid; Paper Spoon should feel like a kitchen table, not a library. |

## 5. Content

| CP ID | Where | Copy |
|-------|-------|------|
| CP-001 | Header | Wordmark: "Paper Spoon". Links: "Try the box", "How it works", "Pricing". Action: "Start a recipe box". |
| CP-002 | Hero | Kicker: "A family recipe box". Headline: "The recipes that raised you, kept in one safe place." |
| CP-003 | Hero | Lede: "Scan the card your grandmother wrote. We keep the stains, the crossings-out, and the note that says “a little sugar, trust me.”" Fineprint: "Free for 25 recipes. No card needed." |
| CP-004 | Hero actions | Primary action: "Start a recipe box — free". Secondary link: "See how it works". |
| CP-005 | Sample recipe card | Tab: "Card 014". Meta: "Serves 6 · 3 hours". Title: "Sunday Sauce". Line: "From Grandma Rose’s index box. Splattered, readable." Ingredients: "2 cans whole tomatoes", "1 onion, halved", "5 cloves garlic, smashed", "½ cup olive oil", "a little sugar, trust me". Note: "“Don’t rush it. Let it sit until the oil floats.”" Caption: "Sample card from the demo box." |
| CP-006 | The box | Label: "01 · The box". Heading: "Paste a link. Or type it the way she said it." Intro: "Give Paper Spoon a recipe link or a dish name and it starts a card for your box. When the card is a photo of handwriting, the scan sits next to the typed text so you can fix a word before you cook." Field label: "Recipe link or dish name". Placeholder: "https://… or “Sunday sauce”". Button: "Add to the box". Empty title: "No cards yet." Empty body: "Paste a link or type a dish name above. When you have the handwritten card, scan it with your phone and we will read it for you." |
| CP-007 | How it works | Label: "02 · How it works". Heading: "Three steps, no recipe-box guilt." Step 1: "Point your phone at the card." / "One photo of the stained index card. Paper Spoon reads the handwriting, keeps the photo beside the typed text, and leaves the spelling exactly as it was." Step 2: "Fix what the scan got wrong." / "“1 tbs” becomes “1 tbsp” with one tap. The original photo stays attached, so you can always check what the card really said." Step 3: "Cook from it with wet hands." / "Cook mode sets the steps in large type, keeps the screen awake, and lets you tap a step to mark it done. No pinching with floury fingers." |
| CP-008 | Pricing | Label: "03 · Pricing". Heading: "Free for the first box. Four dollars for the whole family." Plan 1: "The Box", "$0", "Free, forever. Up to 25 recipes.", "Scan or paste up to 25 recipes", "Cook mode with large text", "Export your box as a printable PDF", action "Start with 25 free". Plan 2: flag "For the whole family", "Family Table", "$4/month", "One bill for up to 5 people.", "Unlimited recipes", "5 family members can add and fix recipes", "Shared shopping list for Sunday dinners", action "Start free, upgrade later". Note: "Paper Spoon is a demo product made for the Design Kit walkthrough. These prices are sample content." |
| CP-009 | Questions | Label: "04 · Questions". Heading: "The questions people ask before they trust a box." Q1: "Does the free box really keep 25 recipes?" / "Yes. The 26th asks you to upgrade. If you say no, nothing is deleted and the first 25 stay readable." Q2: "What happens to the original cards?" / "The photo stays attached to the recipe, word for word. We do not throw away the handwriting." Q3: "Can two people fix the same recipe?" / "On Family Table, up to five people can add or fix recipes. If two people save at once, the last save wins and the earlier version stays one tap away." Q4: "Can I get my recipes out?" / "Yes. Export the whole box as a printable PDF whenever you like. Your cards are yours." |
| CP-010 | Footer | Wordmark: "Paper Spoon". Line: "Made for kitchens, not feeds." Links: "Try the box", "How it works", "Pricing", "Questions". Copyright: "© 2026 Paper Spoon. Demo product built with Design Kit." |

## 6. Sections in order

| Order | Section | Priority | Job (one line) | Requirements |
|-------|---------|----------|----------------|--------------|
| 1 | Header | P1 | Name the product, give three section jumps and one header action. | CP-001, IX-009 |
| 2 | Hero with sample recipe card | P1 | Say what Paper Spoon is and show a real recipe card in the first viewport. | CP-002, CP-003, CP-004, CP-005, VR-001, VR-002, VR-003, VR-004, VR-005, IX-006, IX-010 |
| 3 | The box (demo form) | P1 | Let a visitor add a recipe to a sample box and see empty, error, success and disabled states. | CP-006, VR-006, IX-001, IX-002, IX-003, IX-004, IX-005, IX-007, ST-001, ST-002, ST-003, ST-004, ST-005, ST-006, ST-007 |
| 4 | How it works | P2 | Explain the three steps as copy, with no cards. | CP-007, VR-007, VR-010 |
| 5 | Pricing | P3 | Show two plans and mark the prices as sample content. | CP-008, VR-008 |
| 6 | Questions | P3 | Answer four trust questions in place. | CP-009, VR-009, IX-008, ST-008 |
| 7 | Footer | P3 | Repeat the links and show the demo disclaimer. | CP-010, VR-010, VR-011, IX-009, IX-010 |

If only P1 ships, the header keeps the wordmark and "Start a recipe box" (it jumps to the box); links to sections that have not shipped are hidden until those sections ship. P1 still tells the whole story: promise, sample card, working box.

## 7. States

| ST ID | Part | State | What the person sees | Copy |
|-------|------|-------|----------------------|------|
| ST-001 | The box | Empty (default on load) | Dashed panel where the card list will be; no list rows. | "No cards yet." / "Paste a link or type a dish name above. When you have the handwritten card, scan it with your phone and we will read it for you." |
| ST-002 | The box | Error: empty submit | Error line under the form; field outlined in the danger color; success line hidden. | "Nothing to add yet. Paste a recipe link or type a dish name." |
| ST-003 | The box | Error: short text | Error line under the form; field outlined in the danger color. | "That is too short to be a link or a dish name. Check it and try again." |
| ST-004 | The box | Success: 1–2 cards | A list row appears: dish name or "Link from <host>", plus "Added just now · Not sorted yet". Success line under the list. | "Saved to your box: <title>." |
| ST-005 | The box | Disabled: 3 cards added | Submit button turns tinted with muted text and a not-allowed cursor; the success line explains the demo limit. | "Saved to your box: <title>. The demo box holds 3 cards, so adding is off until you reload." |
| ST-006 | The box | Loading | n/a: the demo box adds a card locally with no network request and no wait. | n/a |
| ST-007 | The box | Field states | Placeholder in muted text; hover border in the accent color; focus-visible ring; invalid border in the danger color; typing clears a visible error. | Placeholder: "https://… or “Sunday sauce”" |
| ST-008 | Questions | Item closed / open | Each question is a row with a marker at the right; opening shows the answer under the question. | Marker "+" when closed, "−" when open. |

## 8. Interactions

| IX ID | Action | Trigger | Response | Keyboard / touch |
|-------|--------|---------|----------|------------------|
| IX-001 | Add a card | Submit the form with a valid link or a dish name of 3+ characters | The box list gains a row, the field clears, the empty panel hides, the success line shows, any error hides, focus stays in the field. | Enter in the field submits; the button is at least 44px tall. |
| IX-002 | Reject an empty submit | Submit with an empty field | Error ST-002 appears, the field is marked invalid, focus returns to the field, success hides. | Works with Enter and with the button. |
| IX-003 | Reject a short entry | Submit with 1–2 characters that are not a link | Error ST-003 appears, the field is marked invalid, focus returns to the field. | Works with Enter and with the button. |
| IX-004 | Clear the error | Type in the field while an error is visible | Error hides and the invalid mark is removed. | Any key that changes the value. |
| IX-005 | Turn off adding | Add the third card | The submit button becomes disabled; the success line explains the demo limit. | The disabled button cannot be activated by click, Enter or Space. |
| IX-006 | Button feedback | Hover or press a button | Primary button darkens on hover and shows a hard offset shadow; pressed darkens again and drops the shadow. Ghost button picks up the tinted surface on hover and the border tone when pressed. | Applies to pointer and touch press. |
| IX-007 | Keyboard focus | Tab through the page | Every link, button, field and question row shows a visible 3px focus outline with a 3px offset. | Focus order follows the page order. |
| IX-008 | Toggle a question | Click a question row, or press Enter or Space on it | The answer opens or closes; the marker switches between "+" and "−". | Native disclosure behavior. |
| IX-009 | In-page links | Activate the wordmark, a header action, a hero action, a nav link or a footer link | Smooth-free instant jump to the matching section: top, the box, how it works, pricing or questions. No link points to a missing section. | Anchor targets are reachable by keyboard. |
| IX-010 | Text link feedback | Hover or press a nav link, footer link, wordmark or the hero text link | Nav and footer links get an off-white background and accent text on hover; wordmark and text link turn accent on hover and darker when pressed. | Pointer and touch press. |

## 9. Requirements

### Visual (VR)

| ID | Priority | Requirement |
|----|----------|-------------|
| VR-001 | P1 | The hero is two columns at 900px and wider: copy on the left (slightly wider), sample recipe card on the right. Below 900px it is one column with the copy first and the card second. |
| VR-002 | P1 | Warm paper palette: cream page, off-white cards, dark brown-black ink, muted brown secondary text, one brick-red accent. No gradients, no glass blur, no purple or blue, no near-black background. |
| VR-003 | P1 | Two type families: a display serif for h1, h2, h3, the recipe card title, the plan names, prices and question rows; a text sans for paragraphs, labels, buttons and inputs. |
| VR-004 | P1 | All headings, paragraphs and list items are left-aligned. No text on the page uses centered alignment. |
| VR-005 | P1 | The sample recipe card looks like a physical index card: strong dark outline, hard offset shadow, slightly rounded corners, ruled ingredient lines, and a red rule to the left of the note. |
| VR-006 | P1 | The box panel is an off-white card with a strong dark outline and hard offset shadow, placed on a tinted band. The empty state is a dashed box. Error and success lines sit below the form in danger and dark green text. |
| VR-007 | P2 | How it works is a numbered list divided by hairlines: large serif ordinals in the accent color on the left, title and paragraph on the right. No cards, no icons. |
| VR-008 | P3 | Pricing shows two bordered plan cards: one row at 900px and wider, one column on phone with The Box first. The featured plan has an accent top rule and a tinted surface. |
| VR-009 | P3 | Questions are full-width rows divided by hairlines, with serif question text on the left and a "+" or "−" marker in the accent color at the right edge. |
| VR-010 | P2 | Section labels ("01 · The box") are small uppercase text with a 3px accent rule above. Section titles and paragraph blocks are capped at a 36rem measure. |
| VR-011 | P3 | The footer is a tinted band with a 2px dark top border: brand and tagline on the left, link row on the right at 900px and wider, copyright line below. |

### Content (CP)

| ID | Priority | Requirement |
|----|----------|-------------|
| CP-001 | P1 | Header copy is exactly the wordmark "Paper Spoon", links "Try the box", "How it works", "Pricing", and action "Start a recipe box". |
| CP-002 | P1 | Hero kicker and headline are exactly CP-002 in the Content table. |
| CP-003 | P1 | Hero lede and fineprint are exactly CP-003 in the Content table. |
| CP-004 | P1 | Hero actions are exactly "Start a recipe box — free" and "See how it works". |
| CP-005 | P1 | The sample recipe card shows exactly CP-005 in the Content table: tab, meta, title, line, five ingredients, note and caption. |
| CP-006 | P1 | The box section shows exactly CP-006 in the Content table, including empty title and empty body. |
| CP-007 | P2 | How it works shows exactly the heading and three steps in CP-007. |
| CP-008 | P3 | Pricing shows exactly the heading, two plans, their bullets and actions, and the sample-content note in CP-008. |
| CP-009 | P3 | Questions shows exactly the heading and the four questions with answers in CP-009. |
| CP-010 | P3 | Footer shows exactly CP-010 in the Content table. |

### Interaction (IX)

| ID | Priority | Requirement |
|----|----------|-------------|
| IX-001 | P1 | A valid submit adds a card, clears the field, hides the empty state and shows the success line; focus stays in the field. |
| IX-002 | P1 | An empty submit shows the ST-002 error, marks the field invalid and returns focus to the field. |
| IX-003 | P1 | A short non-link submit shows the ST-003 error, marks the field invalid and returns focus to the field. |
| IX-004 | P1 | Typing while an error is visible clears the error and the invalid mark. |
| IX-005 | P1 | Adding the third card disables the submit button and extends the success line with the demo limit. |
| IX-006 | P1 | Buttons show hover (darker fill, hard shadow on primary) and pressed (darkest fill, no shadow) feedback. |
| IX-007 | P1 | Every link, button, field and question row shows a 3px focus outline with a 3px offset on keyboard focus. |
| IX-008 | P3 | A question row opens and closes on click, Enter or Space; the marker switches between "+" and "−". |
| IX-009 | P1 | In-page links jump to the top, the box, how it works, pricing or questions; no link points to a missing section. |
| IX-010 | P1 | Nav links, footer links, the wordmark and the hero text link change color on hover and pressed states. |

### States (ST)

| ID | Priority | Requirement |
|----|----------|-------------|
| ST-001 | P1 | On load the box shows the empty state (ST-001) and hides the list and success line. |
| ST-002 | P1 | An empty submit shows the ST-002 error line. |
| ST-003 | P1 | A short non-link submit shows the ST-003 error line. |
| ST-004 | P1 | A successful add shows the card row and the ST-004 success line. |
| ST-005 | P1 | After 3 cards the submit button is disabled and shows the ST-005 success line. |
| ST-006 | P1 | Loading state: n/a because the demo box adds cards locally with no network request. |
| ST-007 | P1 | The field shows placeholder, hover, focus-visible and invalid states; typing clears a visible error. |
| ST-008 | P3 | A question row shows closed with "+" and open with "−". |

## 10. Success checks (measurable)

- [ ] Text contrast is at least 4.5:1 against its background (3:1 for text 24px+ or 19px+ at weight 700).
- [ ] No sideways scroll at 360px wide (and at 1440px wide).
- [ ] Every tap target is at least 44x44px at 360px wide.
- [ ] Empty and error states are shown and readable.
- [ ] Text stays readable at 200% zoom; no clipped or hidden text.
- [ ] At 360px wide the header links and the full form (field + button) wrap inside the viewport with no horizontal scroll (scrollWidth equals 360).
- [ ] At 1440px wide the hero copy column and the sample card sit side by side and the card's right edge is at least 48px from the viewport edge.
- [ ] The lowest text contrast ratio on the page is at least 4.5:1 and zero text nodes fail.
- [ ] The full box state is reachable in 3 adds: after the third add the submit button reports `disabled` and the success line names the 3-card limit.
- [ ] At 200% zoom on a 1440px window, the page has no sideways scroll, zero off-screen text elements and zero clipped text elements.
- [ ] Console errors and failed requests are 0 at both widths.

## 11. Open taste gaps

None. All three open markers from the draft were resolved in `clarify` (see Clarifications).

## 12. Out of scope

- No real accounts, upload, scanning, storage or network requests. The box is a local demo with 3 cards.
- No testimonials, customer counts, ratings or logos (decided in Clarify Q3).
- No dark mode, no blog, no extra pages, no cookie banner, no newsletter form.
- No build step and no framework: static files only.

## 13. Clarifications

### 2026-12-29

Q1: How much can the demo box hold, and what does a saved card look like?
A1: The box holds 3 cards. Each saved card is a plain text row with the dish name (or "Link from <host>" for a link) and the meta line "Added just now · Not sorted yet". After the third card, adding turns off until reload, and the success line says so. Recorded in ST-004, ST-005 and IX-005.

Q2: Which pricing plan carries the filled accent action?
A2: Family Table is the featured plan: accent top rule, tinted surface and the filled accent button. The Box gets the outlined button. On phone The Box comes first. Recorded in VR-008 and CP-008.

Q3: Should the page carry testimonials, customer counts or ratings?
A3: No. No social proof of any kind: no quotes, numbers, ratings or logos. Only product facts, with prices marked as sample content. Removed from the draft; recorded in CP-008 and Out of scope.
