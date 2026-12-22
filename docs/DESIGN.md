# Design direction — Mayank Enterprise

Status: category-first restructure with a dark forest green, warm off-white and gold palette.
Re-verify contrast with src/styles/contrast.test.ts when a token changes.

## 1. Subject, audience, job
Subject: an industrial trader and distributor in GIDC, Vapi. Audience: procurement, engineering and
maintenance staff at fabrication shops, EPC contractors, chemical, pharmaceutical, textile and
paper units, often on a phone on site. Job of the page: find the item, confirm it is the right kind
of item, add it to a list, send one enquiry.

## 2. Concept
A well-run stockist's counter: plain, legible, specific. Dark forest green is the structural brand
colour, warm off-white the page ground, white the cards, and gold the enquiry accent. The enquiry
list is laid out like a material schedule (numbered rows, variant, quantity), mirroring the message
that will be sent. Everything else stays quiet.

## 3. Tokens (defined once in src/styles/theme.css; components use only these)
Colour:

| Token | Hex | Use |
|---|---|---|
| forest | #1F3D2B | primary: footer, buttons, links, focus ring on light |
| forest-deep | #14291D | text on gold buttons |
| cream | #FAF8F3 | page background, photo frame |
| surface | #FFFFFF | cards, enquiry list rows, inputs |
| ink | #1C2520 | body text and headings |
| muted | #55605A | secondary text |
| line | #DAD8D0 | decorative dividers and card borders |
| edge | #6F7B73 | borders of inputs, buttons and other controls (3:1 on surface) |
| gold | #B8932F | enquiry actions, focus ring on forest surfaces |
| tint | #E7F0E9 | quiet category placeholder background |

All colours are flat solids, never gradients.

Type: one self-hosted heading font, system stack for body and UI (no render-blocking requests).
- Headings: Barlow Condensed 600 (h1 700). Sentence case. Line-height 1.1.
- Body and UI: system sans stack. 16px base, line-height 1.55, measure at most 70 characters.
- Specifications and quantities: font-variant-numeric: tabular-nums.
- Scale (rem): 0.875, 1, 1.125, 1.375, 1.75, 2.25, 3. The h1 uses clamp between 2.25 and 3.5.

Shape and depth: radii are small: plate 3px (cards, image plates) and control 6px (buttons,
inputs, chips). No pills. No shadows except one overlay shadow (0 8px 24px rgb(0 0 0 / 0.18)) on
the lightbox. Borders do the structural work.
Spacing: 4px base. Container max 1200px, gutters 16 / 24 / 32px. Section padding 56px mobile, 88px
desktop. Breakpoints: Tailwind defaults.
Focus: 3px solid forest with 2px offset on light surfaces; 3px solid gold on forest surfaces.
Never remove outlines.

## 4. Layout rules
- Left-aligned everywhere. No centred section headings or centred hero.
- No stat bands, no testimonial or logo walls, no heavy gradients or glass effects.
- Icons only where they carry function: enquiry list, WhatsApp, mail, menu, close, chevrons, check,
  and the category placeholder icons.
- Homepage order: Header, Hero, trust strip, Categories, Featured products, Why choose us,
  Industries we serve, enquiry CTA band, Contact, Footer. The homepage never lists all products.
- Header: sticky, 56px, surface background, line bottom border, ink text. Logo and wordmark
  "Mayank Enterprise" link home. Nav: Home, Products, Categories, Contact. Enquiry list button is
  gold with dark green text and a live count. Mobile menu button has aria-expanded, closes on route
  change and Escape.
- Hero: compact; headline (h1), one line of supporting text, "Browse Products" and "Send Enquiry".
- Trust strip: short plain list of the stated strengths, in the supplied words.
- Category cards: four cards, 2x2 on mobile, 4 columns on desktop, each with name, one-line
  description, product count and link to its category route.
- Featured products: six products using the product card, plus "View all products".
- Catalogue: one component on /products and every category route. Keyword search, main-category
  filter on /products only, subcategory filter only when the scope has two or more subcategories,
  "Showing X of Y products", Load More in steps of 12, reset filters, useful empty state.
  Search and subcategory stay in URL query parameters. On mobile the filters sit in a collapsible
  panel opened by a "Filters" button with the active filter count.
- Product card: fixed 4:3 image area, contain-fit photo on off-white; when there is no image, a
  quiet category placeholder with a Lucide icon and the subcategory label on a pale green tint.
  No "Photo not yet available" box and no broken image. Text: subcategory, product name, short
  description, "View details", gold "Add to enquiry".
- Product detail, gallery and enquiry list work as before: full description, variants,
  specifications, native dialog lightbox, add/remove enquiry, variant and quantity in the list.
- Contact: address, both phone numbers (tel:), email (mailto), GSTIN, WhatsApp button, and a
  labelled contact form that prepares a drafted enquiry without storing details.
- Footer: forest background, surface text, gold focus ring, name, tagline, description, nav,
  address, phones, email, GSTIN, copyright.

## 5. Motion
No entrance animations, no scroll effects, no animated backgrounds. Motion only answers an action,
150ms or less, colour/border/opacity only: button state change, lightbox open, chip selection.
Count changes need no animation, only the aria-live announcement. All transitions are removed under
prefers-reduced-motion.
Exception (owner request): the home hero photos auto-advance every 6s with
no controls, and do not auto-play under reduced motion.

## 6. Images
Real supplied photographs only. Every image: width and height attributes, fixed aspect-ratio box,
descriptive alt, loading="lazy" below the fold. Never stretch or distort: use object-contain in the
4:3 frame. Missing image, or an image that fails to load: show the quiet category placeholder.
Never a stock photo.

## 7. Copy rules
- Sentence case, active voice, plain verbs, specific over clever. Only supplied facts and the
  allowed copy list.
- The UI word is "enquiry list" everywhere (not cart, basket, order, checkout). Buttons say what
  happens: "Add to enquiry", "View details", "Enquire on WhatsApp", "Enquire by email",
  "Copy enquiry text", "Remove", "Clear list". Never "Submit".
- An action keeps its name through the flow: "Add to enquiry" leads to "Added to your enquiry
  list"; "Remove" leads to "Removed from your enquiry list"; "Copy enquiry text" leads to "Enquiry
  text copied".
- Errors and empty states say what happened and what to do, without apology or mood.
- Do not promise response times, savings, quality guarantees, certifications or anything not
  supplied.

## 8. Do not use
Gradients, glassmorphism, blur, glow, decorative blobs, parallax, uppercase labels, centred text,
identified default palette colours, ad-hoc hex values, heavy shadows, pills, decorative icons,
fake statistics, emoji, entrance animations, scale or rotate effects.

## 9. Self-critique before reporting
Review any UI change at 320 to 1440px. Check every colour pair against the contrast test and every
control by keyboard.
