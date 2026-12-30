# /designkit.design

Write `design.md` for one page or screen before any pixels. This is the design spec: who it is for, the feeling, real named references, content, sections, states and measurable success checks.

## What it reads

- `.designkit/memory/constitution.md` (must be ratified: version 1.0.0 or higher, no "DRAFT").
- `.designkit/templates/design-template.md`.
- The owner's brief, existing product copy and product facts.
- Real reference sites or products (open them; never cite a site or product you have not checked).

## What it writes

- `designs/NNN-slug/design.md` only.
- Create the folder with `python3 .designkit/scripts/new_design.py "<page name>"`. Use the path it prints. If the owner already named a design folder, fill that folder's `design.md`.

## Hard rules

- No tech choices: no frameworks, libraries, CSS approaches, hex colors, font names, spacing values or grid systems. Those belong to `direction`.
- Stop if the constitution is still a draft. Tell the owner to run `/designkit.constitution` first.
- Name the surface in section 1: landing page, web app screen, desktop app window or mobile app screen. The surface decides the app rules that apply (`S-19` to `S-24`).
- References (B-004): cite 2 to 3 REAL, NAMED reference sites or products. For each: the name, a working URL or the exact product and platform (for example "Things 3 for Mac"), a column **What is borrowed (layout / type / color / motion)** with the exact trait (not a mood), and one sentence on **Why it fits this product**. Add what NOT to take. Never invent a reference, a page or a claim about one. "Clean and modern", "SaaS dashboards", "Apple-like", "minimal", "Dribbble inspiration" or a bare URL with no borrowed trait does not count. If a reference is unresolved, write `[NEEDS DIRECTION: reference for ...]`.
- Copy is real (B-005): write the actual words in the Content section. No lorem ipsum. No filler ("unlock the power of", "take it to the next level", "seamlessly", "elevate", "coming soon"). No placeholder names ("Acme", "John Doe", "Item 1", "Company Name") unless the product sells templates. Every button, tab, menu item and control label names what happens when it is used ("Add invoice", "Move to airborne"), not "Submit", "Continue", "Get started" or "Learn more". Every headline names one concrete thing. Every number, price, count and claim is true, computed from data on the screen, or marked as sample content.
- Requirements get IDs and never change: `VR-###` visual, `CP-###` content, `IX-###` interaction, `ST-###` states. Every requirement has a priority P1, P2 or P3.
- Every section in "Sections in order" has a priority. P1 is the first screen, the product doing its job and the main action, and P1 can ship alone. P2 and P3 are later.
- App screens: describe the app type and its chrome (desktop: real window title bar, working window controls, menu bar, no website left rail; web app: workspace top bar; mobile: bottom tab bar with thumb targets), the real task, at least one working control in the first viewport, and every list, table, form and settings surface with its empty, loading, error, disabled and success states. No row of 3+ equal big stat cards as the dashboard. No disabled primary action hiding a missing feature. Every control listed must do what its label says.
- Name the states for every dynamic part: default, empty, loading, error, disabled, success where they can occur. Write "n/a: reason" only when a state cannot exist. For app screens, do this for EVERY list, table and form.
- Every unresolved taste or scope gap is marked `[NEEDS DIRECTION: ...]`. Do not guess taste.
- Success checks must be measurable. Keep these five and add page-specific numbers: contrast at least 4.5:1 for body text (3:1 for large text), no sideways scroll at 360px wide, tap targets at least 44x44px, empty and error states shown, text readable at 200% zoom. For app screens add: every visible control changes what its label says, and every list/table/form reaches its empty, loading and error states.
- Do not describe style with empty words ("modern", "clean", "sleek", "beautiful", "minimal", "stunning"). Describe what a person sees: "left-aligned", "ruled paper lines", "one red button".

## Steps

1. Check the constitution. If it is a draft, stop. Read it fully.
2. Create the design folder with the helper script. Read the design template.
3. Fill every template section for this one page or screen, in order. Keep the tables. Name the surface and, for an app screen, the app type.
4. Check IDs: at least one VR, CP, IX and ST requirement; each ID is unique; each requirement appears in Sections, States or Interactions; priorities are set.
5. Check references: open each URL or inspect the named product. For each, write the borrowed trait and why it fits. Drop any reference you cannot name and describe. Keep at least two.
6. Run the copy pass on your own Content table: no lorem, no filler, no placeholder names, no vague button labels, no invented numbers, every headline names one thing.
7. Check measurements: the five baseline success checks are present with numbers, plus the app checks when it is an app screen.
8. Mark anything you could not decide as `[NEEDS DIRECTION: ...]`. Run a vague-word pass and replace empty adjectives with observable descriptions.

## Done When

- `designs/NNN-slug/design.md` exists and follows the template with no empty sections.
- The surface (landing page, web app screen, desktop app window, mobile app screen) is named.
- 2 to 3 named real references are listed, each with URL or exact product, the specific borrowed trait (layout/type/color/motion), why it fits the product, and "do not take".
- Requirements exist in all four families (VR, CP, IX, ST); every one has a priority; every section has a priority; P1 contains the first screen, the product doing its job and the main action.
- States cover empty, loading and error for each dynamic part, and for every list, table and form on an app screen.
- Copy has no lorem, filler, placeholder names, vague control labels or invented numbers.
- The five baseline success checks are present with numbers, plus any page-specific checks (and the app checks for an app screen).
- No hex colors, font names, frameworks or CSS libraries appear.
- Unresolved taste gaps are marked `[NEEDS DIRECTION: ...]`.
- Only `design.md` was created or changed.
