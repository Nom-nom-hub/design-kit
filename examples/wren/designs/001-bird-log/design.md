# Design: Wren bird log

> Design ID: 001 | Slug: bird-log | Status: clarified | Date: 2026-12-29 | Round 3
> Flow: `design.md` -> `clarify` -> `direction.md` + `tokens.css` -> `tasks.md` -> `checklist.md` -> implement -> `review.md`
> This file says WHAT and WHY. No tech choices: no hex colors, no font names, no frameworks, no CSS libraries.

## 1. One-line brief

- Surface: mobile app screen (`data-app-type="mobile-app"`), designed 360px wide first.
- Brief: a working bird log for a Saturday morning walk: a birder must see today's sightings, add one more bird with one tap, log a new sighting in three taps, filter the life list by habitat, and jump into logging from a place on the walk.

**Named idea (B-001):** The phone bird log that turns a sighting into three taps and stamps each species onto a hand-drawn life list.

## 2. Who it is for

- Primary person: Nell, a weekend birder on a cold December walk around the Mill pond loop. She has binoculars in one hand and a phone in the other.
- What she already knows: bird names, her local places, what a count is, and that a life list is the list of every species she has seen. She does not want an account, a tutorial or a map app.
- What she needs to understand in 10 seconds: what she has seen today, where and when, and that one tap adds another bird.
- Context and device: a phone held in one hand outdoors, 360px wide, cold fingers, bright sky. Sometimes she reviews the walk at home on a laptop, so the screen also has to sit well on a wide desk.

## 3. The feeling, in plain words

- A field notebook tucked into a pocket: pine ink on cool paper, a mist sky around the page, kingfisher teal stamps and one marigold highlighter stroke for the main action.
- Hand-drawn, not clip art: a chubby wren on a twig, a leaf / wave / tree stamp on every sighting, a feather beside binoculars when a filter is empty, a sketch map of the walk with three marigold pins.
- Fast thumbs: big fields, a stepper with a real disabled minus, tabs at the bottom where the thumb rests, and a count tag that pops when a bird is added.
- Quietly alive: cards rise once on load, the stamp pops on "Add one more", a toast confirms what changed, and the life list shows three paper skeletons while it opens.

## 4. Real references (3, never invented)

| # | Reference (name + URL or exact product) | What is borrowed (layout / type / color / motion) | Why it fits this product | Do not take |
|---|------------------------------------------|---------------------------------------------------|--------------------------|-------------|
| 1 | eBird (https://ebird.org) | Layout: species checklist rows that pair a bird name with a count, a place and a date/time in one compact line. | Birders already read checklists that way, so Today and the life list need no tutorial: name, place, time, count in one scan. | Its dense desktop tables, scientific-name-first rows and map-heavy pages. |
| 2 | AllTrails (https://www.alltrails.com) | Color: forest green and sunshine yellow on clean white, with small rounded tags for stats. | An outdoors app needs sunlit legibility on a phone and a clear "go" action; forest plus marigold reads as a trail app, not a generic blue travel app. | Trail photo cards, subscription upsells and star ratings. |
| 3 | Things 3 for iPhone (Cultured Code, https://culturedcode.com/things/) | Layout and motion: a bottom tab bar with a large primary add action and a short press/stamp response when an item is completed. | Logging has to work one-thumbed outdoors, and a tap needs an obvious physical answer; the stepper and stamp pop give that. | Task scheduling, its sidebar and drag gestures. |

## 5. Content

| CP ID | Where | Copy |
|-------|-------|------|
| CP-001 | Header | Wren mark (aria-label "Wren field mark: a small wren on a twig"); wordmark "Wren"; date "Saturday 29 December"; tag "Sample field notes"; skip link "Skip to sightings". |
| CP-002 | Today head | Eyebrow "Field log · Mill pond walk"; heading "Today's sightings"; count line computed from the rows: "3 sightings · 6 birds logged today". |
| CP-003 | Field memo | Label "Field memo"; text "Still and cold at the feeders. Wrens moving at 09:40."; illustration aria-label "Hand-drawn wren perched on a twig". |
| CP-004 | Today action and list title | Button "Log a sighting"; list heading "Logged today". |
| CP-005 | Today sighting rows (sample data) | Wren · Garden feeders · 09:42 · ×2 · "Add one more". Robin · Mill pond · 08:55 · ×1 · "Add one more". Blue tit · Garden feeders · 08:31 · ×3 · "Add one more". Toast pattern: "<Species> ×<n> at <Place>." e.g. "Wren ×3 at Garden feeders.". |
| CP-006 | Log form | Title "Log a sighting"; hint "Three taps: name the bird, set the count, pick the place."; labels "Species" (placeholder "Wren"), "Count" (buttons "Decrease count" / "Increase count"), "Place"; options "Garden feeders", "Mill pond", "Oak copse"; buttons "Save sighting" (busy "Saving…") and "Cancel". |
| CP-007 | Log form error, busy and success | Empty species error "Name the bird you saw, for example “Wren”."; busy "Saving…"; success toast "Saved <Species> ×<n> at <Place>." for a new sighting, or "Saved <Species> ×<n> more at <Place>." when it merges into the same species and place today. Examples from the run: "Saved Pied wagtail ×3 at Mill pond." and "Saved Wren ×2 more at Garden feeders.". |
| CP-008 | Life list head and filters | Eyebrow "Field notebook"; heading "Life list"; count line computed: "6 species · 6 sightings · 12 birds logged"; filters with live counts "All 6", "Garden 3", "Water 2", "Wood 1", "Rare 0". |
| CP-009 | Life list rows (sample data) | Wren · "First seen 29 Dec 2026" · "Garden feeders · 1 sighting" · ×2. Robin · 29 Dec 2026 · "Mill pond · 1 sighting" · ×1. Blue tit · 29 Dec 2026 · "Garden feeders · 1 sighting" · ×3. Goldfinch · 14 Dec 2026 · "Garden feeders · 1 sighting" · ×4. Great tit · 14 Dec 2026 · "Oak copse · 1 sighting" · ×1. Heron · 14 Dec 2026 · "Mill pond · 1 sighting" · ×1. |
| CP-010 | Life list loading | Three skeleton field cards with aria-label "Loading the life list"; note "Opening the field notebook…". |
| CP-011 | Life list empty states | Rare: illustration aria-label "Hand-drawn feather beside a pair of binoculars"; title "No rare birds on your list yet."; body "Rare visitors land here when you log one. Try the pond at first light."; button "Show all species". Other habitat filters: "No <habitat> birds on your list yet." / "Log a sighting at a <habitat> place and it lands here." / "Show all species". |
| CP-012 | Places head | Eyebrow "Three stops on the walk"; heading "Places"; count line computed: "3 places · 12 birds logged". |
| CP-013 | Places map | Map aria-label "Hand-drawn map of the walk: Garden feeders at the top right, Mill pond at the centre left, Oak copse at the bottom right"; caption "Walk route · Mill pond loop · map: self-made SVG". |
| CP-014 | Places rows | Garden feeders · "Garden · 3 sightings" · ×9 · "Log from here". Mill pond · "Water · 2 sightings" · ×2 · "Log from here". Oak copse · "Wood · 1 sighting" · ×1 · "Log from here". Toast "Logging at <Place>."; note "Sample field notes · demo resets on reload.". |
| CP-015 | Footer and tabs | Tab labels "Today", "Life list", "Places"; footer "Wren demo · sample field notes, resets on reload · Illustrations: self-made SVG.". |

## 6. Sections in order

| Order | Section | Priority | Job (one line) | Requirements |
|-------|---------|----------|----------------|--------------|
| 1 | App header | P1 | Name the app and the day, mark the data as sample; no fake phone status bar. | CP-001, VR-001, VR-002 |
| 2 | Today head | P1 | Say what today's list is and how many birds are logged, computed from the data. | CP-002, VR-002 |
| 3 | Field memo | P2 | One field note and the self-made wren drawing anchor the day. | CP-003, VR-005 |
| 4 | Log a sighting action and form | P1 | Open a three-field form that adds or merges a sighting with error, busy and success states. | CP-004, CP-006, CP-007, VR-011, ST-004, ST-005, ST-006, IX-001..IX-004, IX-010 |
| 5 | Logged today cards | P1 | Show today's sightings as field cards; "Add one more" increments and confirms. | CP-005, VR-004, VR-007, ST-014, IX-005 |
| 6 | Life list tab | P1 | Open with a short loading state, then show the species list with live habitat filters and a designed empty state. | CP-008..CP-011, VR-006, ST-007..ST-009, IX-006..IX-008 |
| 7 | Places tab | P2 | Show the three stops on a hand-drawn map with computed totals and "Log from here". | CP-012..CP-014, VR-005, ST-010..ST-013, IX-009 |
| 8 | Footer and bottom tab bar | P1 | Credit the sample data and art; switch tabs with a thumb-sized bar. | CP-015, VR-006, IX-006, IX-012 |

If only P1 ships, the app still does the job: see today's sightings, log one, add one more, open the life list, filter it and read the Rare empty state. Places and the memo are P2 polish.

## 7. States

| ST ID | Part | State | What the person sees | Copy |
|-------|------|-------|----------------------|------|
| ST-001 | Today list | Empty | n/a: the list starts with three sample sightings and only grows; there is no delete. | n/a |
| ST-002 | Today list | Loading | n/a: the three sample sightings come from memory at boot with no request. | n/a |
| ST-003 | Today list | Error | n/a: no request can fail; entry errors live on the form (ST-004). | n/a |
| ST-004 | Log form | Error: empty species | Crimson 2px border and soft crimson fill on Species, error line under it, aria-invalid, focus returns to Species. | "Name the bird you saw, for example “Wren”." |
| ST-005 | Log form + stepper | Disabled and busy | Minus button is greyed at count 1 and works again at 2+. While saving: Save reads "Saving…", Save and Cancel are disabled, form is aria-busy for 500ms. | "Saving…" |
| ST-006 | Log form | Success: added or merged | Form closes and resets; a new card appears at the top (or the matching card's count rises); focus lands on that card's "Add one more"; toast confirms. | "Saved Pied wagtail ×3 at Mill pond." / "Saved Wren ×2 more at Garden feeders." |
| ST-007 | Life list | Loading: first open | The tab shows three skeleton field cards, shimmer runs once per card, container is aria-busy for 650ms, then the six rows replace them. | "Opening the field notebook…" |
| ST-008 | Life list | Empty: Rare filter | Designed panel with the feather-and-binoculars drawing, title, body and a reset button; list hidden and cleared. | "No rare birds on your list yet." / "Rare visitors land here when you log one. Try the pond at first light." / "Show all species" |
| ST-009 | Life list | Error | n/a: the life list is computed from the in-memory sightings; there is no request. | n/a |
| ST-010 | Places list | Empty | n/a: fixed list of three demo places; places cannot be added or removed. | n/a |
| ST-011 | Places list | Loading | n/a: rendered from memory at boot. | n/a |
| ST-012 | Places list | Error | n/a: no request. | n/a |
| ST-013 | Places list | Success: Log from here | Switches to Today, opens the form with Place preset and focus on Species; toast says where logging will happen. | "Logging at Mill pond." |
| ST-014 | Today cards | Success: Add one more | Count tag rises by one with a pop, count line updates, toast names species, new count and place; Life list and Places totals follow when open. | "Wren ×3 at Garden feeders." |

## 8. Interactions

| IX ID | Control label | Action | Trigger | Visible result | Keyboard / touch |
|-------|---------------|--------|---------|----------------|------------------|
| IX-001 | Log a sighting | Open the log form | Click `#log-open` | Form panel appears under the button; `aria-expanded="true"`; focus on Species; stepper resets to 1 with minus disabled; second click closes the form. | Native button, 52px high, full width. |
| IX-002 | Decrease count / Increase count | Set the count from 1 to 99 | Click `#count-minus` / `#count-plus` | Output number changes; minus is disabled at 1 (and plus at 99); output is aria-live. | 44×44 native buttons. |
| IX-003 | Save sighting | Validate and save | Submit `#log-form` | Empty species shows ST-004. A valid submit shows "Saving…" (disabled, 500ms), then adds a row or merges, closes and resets the form, shows the toast and focuses the saved card's "Add one more". | Native submit; focus moves to the error or the saved card. |
| IX-004 | Cancel | Close the form without saving | Click `#log-cancel` | Form hides, `aria-expanded="false"`, focus returns to "Log a sighting". Ignored while saving. | 44px native button. |
| IX-005 | Add one more | Add one bird to a today sighting | Click `[data-action="more"]` on a card | Card count tag rises (e.g. ×2 to ×3) with a pop, its aria-label updates, the count line updates, toast confirms; life list and places totals refresh from the same data. | 44px high native button; focus stays on it. |
| IX-006 | Today / Life list / Places | Switch tab | Click a bar button `[data-tab]` | The matching panel shows; the other two hide; `aria-current="page"` and the 4px marigold rule move; focus moves to the panel h1. Life list starts its first-open loading. | 64px tab buttons with icon and label. |
| IX-007 | (tab switch) | First open of Life list | Click "Life list" | Three skeletons and "Opening the field notebook…" for 650ms with `aria-busy="true"`, then the six rows; later opens render at once. | Focus already on the Life list h1. |
| IX-008 | All / Garden / Water / Wood / Rare | Filter the life list | Click `button[data-habitat]` | `aria-pressed` moves; rows filter to habitat; Rare (and any empty filter) shows the designed empty state; counts stay live. | 44px segmented buttons. |
| IX-009 | Show all species | Leave the empty state | Click `#life-empty-action` | Filter returns to All, six rows return and focus moves to the All filter. | Native button. |
| IX-010 | Log from here | Start logging at a place | Click `[data-log-place]` in Places | Switches to Today, opens the form with Place preset, focuses Species and shows "Logging at <Place>." | Native 44px button. |
| IX-011 | Species field | Type a bird name | Input in `#species` | Typing clears the error text and `aria-invalid`; Save accepts any non-empty name. | Standard text input, 48px high, labelled. |
| IX-012 | Skip to sightings | Skip the header | Tab to the skip link, Enter | Focus moves to `#main`; hash becomes `#main`. | Visible 44px skip link on focus. |

## 9. Requirements

### Visual (VR)

| ID | Priority | Requirement |
|----|----------|-------------|
| VR-001 | P1 | Mobile app column: full-bleed paper at 640px and below; at wider widths a 390px column with 28px radius, 1px line border and soft shadow centered on a mist `#D9E6E2` stage with a self-made contour-line SVG pattern. Header, scrollable main and bottom tab bar inside the column. No fake phone bezel, notch, status bar or browser bar. |
| VR-002 | P1 | Type roles: Gabarito 600/700 for wordmark (24px), h1 (28px), h2/h3 (17px), form title (18px); Atkinson Hyperlegible 400/700 for body, UI, labels and buttons at 13-15px; Spline Sans Mono 500 for date line, meta, times and tags at 11-13px. No Inter-only and no serif. |
| VR-003 | P1 | Palette: paper `#FBFDFC`, white cards, soft `#EFF4F2`, ink `#14352C`, muted ink `#46615A`, pine `#0E2B23`, kingfisher teal `#0B6B66`, marigold `#F0B100`, tag `#FFE9A8`, line `#C9DAD4`, crimson `#A3123A` for errors only. No gradients; the stage pattern is a URL-encoded SVG data URI. |
| VR-004 | P1 | Field cards: 14px radius, 1px line border, soft shadow, 12px padding, grid of stamp disc / body / count tag and a left-aligned 44px "Add one more" ghost button; 121px tall at 360px. |
| VR-005 | P1 | Self-made SVG art, all credited: wren mark 36px in the header; wren illustration 104×76 in the field memo (role img); leaf, wave and tree stamp glyphs; feather-and-binoculars empty drawing 150px wide; three-pin sketch map with pond, trees and dashed route; three tab icons. |
| VR-006 | P1 | Bottom tab bar: three equal tabs, 64px tall, 22px icons, 12px labels, 4px marigold rule on the active tab with ink text, muted inactive tabs, hairline top border. |
| VR-007 | P2 | Motion: 200ms rise on sighting rows at load and new life rows; 220ms pop on count tags; 200ms toast-in; 1100ms skeleton shimmer only while the Life list loads; 140ms hover/press; press shifts 2px. Reduced motion removes all of it. |
| VR-008 | P2 | Focus-visible: 3px teal outline with 2px offset on inputs, buttons, filters and the skip link; inset outline on tabs and stepper buttons; never removed without a replacement. |
| VR-009 | P2 | 360px layout: one column; header fits brand, date and sample tag on one row; memo sits beside its text; filters wrap into two rows; cards stack; no sideways scroll. |
| VR-010 | P2 | 1440px layout: 390px app column centered on the patterned stage with 28px top and bottom radius, 1px border and shadow; stage padding 40px vertical and 24px horizontal. |
| VR-011 | P2 | Buttons: primary marigold with 2px ink border, 10px radius and 2px offset ink shadow, pressed shifts down 2px; Save is kingfisher teal with the same border and shadow; ghost buttons use a 1px line border; disabled buttons use soft fill and muted ink with no shadow. |
| VR-012 | P2 | Skips and resets: h1 headings and `#main` accept programmatic focus without a visible ring; tab switches focus the panel h1; save focuses the saved card's "Add one more"; empty-state reset focuses the All filter. |

### Content (CP)

| ID | Priority | Requirement |
|----|----------|-------------|
| CP-001 | P1 | Header copy is exactly CP-001 (mark label, wordmark, date, sample tag, skip link). |
| CP-002 | P1 | Today eyebrow, heading and computed count line match CP-002. |
| CP-003 | P2 | Field memo label, note, illustration label and credit match CP-003. |
| CP-004 | P1 | The primary button says "Log a sighting" and the list heading says "Logged today". |
| CP-005 | P1 | The three sample today rows, count tags, "Add one more" labels and toast pattern match CP-005. |
| CP-006 | P1 | Log form title, hint, labels, placeholder, stepper names, options and button labels match CP-006. |
| CP-007 | P1 | Form error, busy label and both success toast patterns match CP-007. |
| CP-008 | P1 | Life list eyebrow, heading, computed count line and filter labels with live counts match CP-008. |
| CP-009 | P1 | Life list row copy for all six sample species matches CP-009. |
| CP-010 | P2 | Loading note and loading aria-label match CP-010. |
| CP-011 | P2 | Rare and habitat empty state title, body, action and illustration label match CP-011. |
| CP-012 | P2 | Places eyebrow, heading and computed count line match CP-012. |
| CP-013 | P2 | Map aria-label and caption match CP-013. |
| CP-014 | P2 | Places rows, totals, "Log from here" labels, toast and sample note match CP-014. |
| CP-015 | P2 | Tab labels and footer line match CP-015. |

### Interaction (IX)

| ID | Priority | Requirement |
|----|----------|-------------|
| IX-001 | P1 | "Log a sighting" opens and closes the form, toggles aria-expanded, resets the stepper and focuses Species. |
| IX-002 | P1 | Stepper minus and plus work between 1 and 99; minus is disabled at 1; output is aria-live. |
| IX-003 | P1 | Save validates the species, shows the error or a 500ms busy state, then adds or merges, resets and closes the form, shows the toast and focuses the saved card action. |
| IX-004 | P1 | Cancel closes the form, returns focus to "Log a sighting" and is ignored while saving. |
| IX-005 | P1 | "Add one more" increments the row count, tag, aria-label, count line and toast, and refreshes derived totals. |
| IX-006 | P1 | Bottom tabs switch panels, move aria-current and the marigold rule, and focus the panel h1. |
| IX-007 | P1 | The first open of Life list shows 3 skeletons with aria-busy for 650ms, then the list; later opens render at once. |
| IX-008 | P1 | Habitat filters set aria-pressed and filter rows; empty filters show the designed empty state. |
| IX-009 | P1 | "Show all species" resets the filter, restores six rows and focuses the All filter. |
| IX-010 | P1 | "Log from here" switches to Today, opens the form with Place preset, focuses Species and shows the toast. |
| IX-011 | P2 | Typing a species clears the error and aria-invalid. |
| IX-012 | P2 | The skip link moves focus to the main region. |

### States (ST)

| ID | Priority | Requirement |
|----|----------|-------------|
| ST-001 | P1 | Today list empty is n/a: three sample sightings at boot, list only grows (documented reason). |
| ST-002 | P1 | Today list loading is n/a: in-memory sample data, no request. |
| ST-003 | P1 | Today list error is n/a: no request; form errors cover entry. |
| ST-004 | P1 | Empty species shows the crimson field state, error line, aria-invalid and focus on Species. |
| ST-005 | P1 | Minus is disabled at count 1; saving disables Save and Cancel for 500ms with "Saving…" and aria-busy. |
| ST-006 | P1 | Success adds or merges a sighting, closes and resets the form, shows the toast and focuses the saved card action. |
| ST-007 | P1 | Life list first open shows three shimmer skeletons and aria-busy for 650ms before the rows. |
| ST-008 | P1 | Rare filter shows the designed empty state: drawing, title, body and "Show all species"; other empty filters get their own copy. |
| ST-009 | P1 | Life list error is n/a: computed from in-memory data, no request. |
| ST-010 | P2 | Places empty is n/a: fixed list of three demo places. |
| ST-011 | P2 | Places loading is n/a: rendered from memory at boot. |
| ST-012 | P2 | Places error is n/a: no request. |
| ST-013 | P2 | "Log from here" shows success: switches tab, presets place, opens form and toasts. |
| ST-014 | P2 | "Add one more" shows success: tag pop, count line update and toast. |

## 10. Success checks (measurable)

- [x] Text contrast is at least 4.5:1 against its background (3:1 for text 24px+ or 19px+ bold).
- [x] No sideways scroll at 360px wide (and at 1440px wide).
- [x] Every tap target is at least 44x44px at 360px wide.
- [x] Empty and error states are shown and readable.
- [x] Text stays readable at 200% zoom; no clipped or hidden text.
- [x] Every visible control changes what its label says, and using every control once leaves none dead (21 control sweeps, 0 dead).
- [x] Every list, table and form reaches its empty, loading, error, disabled and success states, or states the reason it cannot (ST-001 to ST-014).
- [x] The first viewport shows the real working task; chrome fits the mobile app type and no row of 3+ big stat cards is the main content.
- [x] Every count, total, first-seen date and filter count is computed from the sample sightings, never hardcoded.

## 11. Open taste gaps

None. The owner answered the reference, copy and app-chrome decisions in the design brief for this walkthrough.

## 12. Out of scope

- No network, accounts, login, photo upload, sound ID, GPS, maps SDK, offline sync or sharing.
- No delete or edit of a sighting; counts only grow and new sightings are added. "Rare" is a filter with no sample species tagged rare, so the empty state is always reachable.
- Places are a fixed list of three demo stops; they cannot be added, renamed or removed.
- Data lives in memory and resets on reload; the Life list opening wait is a local 650ms demo wait and the form saving wait is 500ms.
