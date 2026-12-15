# Design direction — Mayank Enterprise

Status: palette derived from the supplied logo: brand purple, galvanised grey and stencil yellow. Re-verify contrast with src/styles/contrast.test.ts when a token changes. Do not change this file's direction on your own; propose changes in your report.

## 1. Subject, audience, job
Subject: an industrial trader and distributor in GIDC, Vapi. Audience: procurement, engineering and maintenance staff at fabrication shops, EPC contractors, chemical, pharmaceutical, textile and paper units, often on a phone on site. Job of the page: find the item, confirm it is the right kind of item, add it to a list, send one enquiry.

## 2. Concept
A well-run stockist's counter: plain, legible, specific. The visual vocabulary comes from the trade and the logo: the logo purple, galvanised grey and stencil-yellow marking, the equipment schedule / material list. Spend boldness in two places only:
1. The hero shows a typographic index of the whole range (the four sections, each with its categories, all linked), so a visitor sees what is stocked in the first screen.
2. The enquiry list is laid out like a material schedule (numbered rows, variant, quantity), mirroring the message that will be sent.
Everything else stays quiet. Product photographs are the main visual interest.

## 3. Tokens (define once in src/styles as the Tailwind theme; components use only these)
Colour (all values provisional; the contrast test in Day 1 must pass):
| Token | Hex | Use |
|---|---|---|
| galvanised | #F3F3F4 | page background |
| surface | #FFFFFF | cards, enquiry list rows, inputs |
| plate | #E6E5E9 | behind product photos, quiet fills |
| ink | #1F1B26 | body text and headings |
| muted | #5A5666 | secondary text |
| brand | #42196A | brand: footer, links, buttons, focus ring on light |
| weld | #CFCDD6 | decorative dividers and card borders |
| edge | #8A8696 | borders of inputs, buttons and other controls (needs 3:1 on surface) |
| stencil | #E9B100 | primary enquiry actions ONLY; text on it is ink; focus ring on brand surfaces |

The brand purple is used only as a flat solid colour, never as a gradient.

Type (self-hosted with @fontsource, latin subset only; bundle only the weights used):
- Headings: Barlow Condensed 600 (h1 700). Sentence case. Line-height 1.1.
- Body and UI: Public Sans 400, 500, 600. 16px base, line-height 1.55, measure at most 70 characters.
- Specifications and quantities: font-variant-numeric: tabular-nums.
- Scale (rem): 0.875, 1, 1.125, 1.375, 1.75, 2.25, 3. The h1 uses clamp between 2.25 and 3.5.

Shape and depth: radii are two tokens, plate 2px (cards, image plates) and control 4px (buttons, inputs, chips). No pills. No shadows except one overlay shadow (0 8px 24px rgb(0 0 0 / 0.18)) on the lightbox. Borders do the structural work.
Spacing: 4px base. Container max 1200px, gutters 16 / 24 / 32px. Section padding 56px mobile, 88px desktop. Breakpoints: Tailwind defaults.
Focus: 3px solid brand with 2px offset on light surfaces; 3px solid stencil on brand surfaces. Never remove outlines.

## 4. Layout rules
- Left-aligned everywhere. No centred section headings or centred hero.
- No stat bands, no rows of identical icon + title + text cards, no testimonial or logo walls.
- Icons only where they carry function: enquiry list, WhatsApp, mail, menu, close, chevrons, copy, remove, check.
- Section order: Header, Hero, Products, About, Contact, Footer. Products come right after the hero because finding a product is the visitor's job.

Header (sticky, 56px, surface background, weld bottom border, ink text):
```
[Logo Mayank Enterprise]       Products  About  Contact        [Enquiry list (2)]
```
The logo and the wordmark "Mayank Enterprise" sit together at the left in one link to the top of the page. The enquiry list button is stencil with ink text; on mobile it is the visible icon plus count, and the nav sits in a menu button (edge border, ink icon). The mobile menu opens as a surface panel with a weld top border. Count has an aria-live announcement.

Hero (desktop two columns; mobile stacks headline, text, buttons, then the index):
```
+-------------------------------------------------------------------+
| Headline (h1)                        Industrial hardware
| 2 to 3 sentences, from supplied        Industrial pipes and tubes
| facts only                             Pipe fittings and flanges
|                                        ...
| [Browse products] [Start enquiry]    Welding consumables
|                                        Welding electrodes
|                                        ...
|                                      Safety accessories
|                                        Personal protective equipment (PPE)
|                                      Power tools
|                                        ...
+-------------------------------------------------------------------+
```
Section names are bold plain text (not uppercase) and link to the catalogue with that section selected; each category line links with that category selected. Links must select the filter and scroll to #products without a page reload. No hero photograph unless the owner supplies one for this purpose; no gradient, stats or decorative graphic.

Catalogue:
```
Products                          (h2)
Sections:    [All] [Industrial hardware] [Welding consumables] [Safety accessories] [Power tools]
Categories:  [All in this section] [chip] [chip] ...      (second row only after a section is chosen,
                                                            and only if the section has 2+ categories)
grid: 1 column below 640px, 2 columns from 640px, 3 columns from 1024px
+---------------------+
| photo plate (4:3)   |   plate background; object-fit decided when real photos arrive
+---------------------+
| Category (muted, small, sentence case)
| Product name (h3, Barlow Condensed 1.375rem)
| Short description, 2 lines max
| View details          [Add to enquiry]
+---------------------+
```
- Card border: 1px weld, radius plate. Hover/focus: border becomes edge. No lift, no shadow, no scale.
- Add to enquiry: stencil button. After adding it becomes a quiet bordered state "In your enquiry list" with a check icon, plus a text button "Remove". Never creates duplicates. For quantityEnabled products the added state shows a quantity stepper.
- Filter chips: the section row and the category row wrap on desktop; on mobile each is a horizontally scrollable row with the selected chip scrolled into view. Selected chip = brand background, white text, plus a check icon (not colour alone). Filter state is held in URL search params (?section=...&category=...) through a small hook using history.pushState and popstate, with no library, so hero links and the back button work. Show a result count in text ("12 products") only if it comes from real data. A section or category with no products yet shows a plain "No products listed yet in this category. Send a general enquiry." message with the enquiry buttons.
- Add search only if the catalogue exceeds about 30 products. Decide after the data exists.

Product detail view (replaces main content; h1 is the product name):
```
Back to products
+---------------------+   Category
| main photo (4:3)    |   Product name (h1)
|                     |   Short description
+---------------------+   Variant select (only if variants exist)
| thumb thumb thumb   |   Quantity (only if quantityEnabled)
+---------------------+   [Add to enquiry]  [Enquire about this product]
                          Description
                          Specifications (a dl; rows separated by weld lines)
```
- Gallery: scroll-snap strip for touch swipe, thumbnails, previous/next buttons with accessible names, arrow keys, a native <dialog> lightbox opened from the main photo. Only show controls that apply: a single photo shows no thumbnails or arrows, and no empty slots.
- "Enquire about this product" opens a small choice of WhatsApp or email for that one product.
- Mobile: main photo full width, thumbnails scroll horizontally, and a fixed bottom action bar carries Add to enquiry and Enquire, padded for the safe area and never covering content (add bottom padding to the view).

Enquiry list view (h1 "Your enquiry list"):
```
Item   Product                 Variant          Quantity        
1      [thumb] Name            [select]         [- 2 +]     Remove
       Category
2      ...
Additional message (optional)  [textarea, labelled]
[Enquire on WhatsApp]  [Enquire by email]  Copy enquiry text   Clear list
Note: Your list is saved in this browser only. WhatsApp or your email app opens with this list written out; nothing is sent until you send it yourself.
```
- Numbering is correct here because it mirrors the numbered message. Rows are an ordered list; controls have visible labels; on mobile each row stacks with the thumbnail left.
- Empty state: "Your enquiry list is empty." plus "Add products from the catalogue and send one enquiry for all of them." plus a link to the catalogue, plus the general-enquiry buttons.
- No subtotal, tax, shipping, discount or payment text anywhere.
- WhatsApp and email buttons are visually distinct from each other by icon and label, same weight, both outlined or both solid ink; stencil is reserved for "Add to enquiry" and the header enquiry button.

About (left column: supplied overview as 2 short paragraphs; right column: two plain lists):
- "Industries we serve": the supplied list, plain text.
- "Strengths": the six supplied strengths as a plain definition-style list, in the supplied words. No icons, no numbers, no cards.

Contact (two columns): left, address block, clickable phones (tel:), email (mailto:), GSTIN; right, the two general-enquiry buttons. No opening hours, no map unless supplied.

Footer (brand background, surface text, stencil focus ring): the logo on a small white tile next to the name and tagline, one-sentence description from the brief facts, the three nav links, contact details, GSTIN, "© {current year} Mayank Enterprise". No extra columns.

## 5. Motion
No entrance animations, no scroll effects, no animated backgrounds. Motion only answers an action, 150ms or less, colour/border/opacity only: button state change, lightbox open, chip selection. Count changes need no animation, only the aria-live announcement. All transitions are removed under prefers-reduced-motion.

## 6. Images
Real supplied photographs only. Every image: width and height attributes, aspect-ratio box, descriptive alt, loading="lazy" except the first photo of a detail view. Never stretch. Missing image, or an image that fails to load: show the plain plate with the small muted text "Photo not yet available" at its bottom left; the heading already names the product, so the plate text is hidden from screen readers. Never a stock photo.

## 7. Copy rules
- Sentence case, active voice, plain verbs, specific over clever. Facts only from docs/PROJECT_BRIEF.md.
- The UI word is "enquiry list" everywhere (not cart, basket, order, checkout). Buttons say what happens: "Add to enquiry", "View details", "Enquire on WhatsApp", "Enquire by email", "Copy enquiry text", "Remove", "Clear list". Never "Submit".
- An action keeps its name through the flow: "Add to enquiry" leads to "Added to your enquiry list"; "Remove" leads to "Removed from your enquiry list"; "Copy enquiry text" leads to "Enquiry text copied".
- Errors and empty states say what happened and what to do, without apology or mood.
- Headline direction (owner to confirm): name the range and the place, for example "Industrial piping, valves, welding supplies and safety equipment from GIDC, Vapi". The tagline appears in the header area or footer, not as the hero headline. Do not promise response times, savings, quality guarantees or anything not supplied.

## 8. Do not use (generic patterns this project rejects)
Warm cream background with serif display and terracotta accent; near-black background with a neon accent; newspaper-style dense columns and hairline-rule layouts; identical rounded cards with the same soft shadow; one border radius on everything; gradient washes or glass effects; tracked-out ALL-CAPS labels above headings or any uppercase labels; eyebrows above every heading; labels joined with middle dots or "WORD — fragment" labels; arrows appended to button or link text; monospace data labels; one word of a headline in a different colour or italic; numbered markers on content that is not a sequence; fade-and-slide-up reveals; hover animation on every card; emoji; decorative icons; fake statistics.

## 9. Self-critique before reporting
After building any UI phase, review it at 320, 390, 768 and 1440px (screenshots if your tool can take them). Ask: would this look identical on an unrelated business site? Remove one decoration. Check every colour pair against the contrast test and every control by keyboard.