# Project brief — Mayank Enterprise website

## 1. Business (supplied by the owner; never add to it)
- Name: Mayank Enterprise. Tagline: "Powering Businesses with Innovation". Proprietor: Mayank Pandey.
- Type: Industrial Trader and Distributor, based in GIDC, Vapi, Gujarat, India.
- Address: DN Complex, Shop No. 1, J Type, Near Mother Teresa High School, GIDC, Vapi – 396191, Gujarat, India.
- GSTIN: 24GQIPP2254K1ZI. Email: mayankenterprisesvapi@gmail.com. Mobiles: +91 9327319695, +91 9106327592.
- WhatsApp number: NOT CONFIRMED. Keep it as an empty config value with TODO(confirm). Never build WhatsApp links from a guessed number.
- Overview (supplied): supplies industrial piping systems, valves, structural steel, fasteners, welding consumables, welding machinery, automation equipment, cutting tools, abrasives and personal protective equipment.
- Customers (supplied): fabrication shops, heavy engineering, paper mills, polymer manufacturing, chemical and petrochemical industries, pharmaceutical units, textiles, EPC contractors, infrastructure projects.
- Stated strengths (supplied): genuine materials, quality authentication, applicable industrial standards, competitive pricing, manufacturer sourcing, timely dispatch.
- NOT supplied, so must not appear anywhere: opening hours, founding year, years of experience, certifications, brands carried, prices, stock levels, warranties, client names, testimonials, map coordinates, social media.

## 2. Purpose
Let procurement, engineering and maintenance people find a product, check it is the right kind of item, add it to a list, and send ONE consolidated enquiry by WhatsApp or email. Success is genuine enquiries, fast and trustworthy. Visitors are often on a phone, on site or in a plant, and they scan more than they read.

## 3. Scope
In: one page with hero, product catalogue with category filter, product detail view (photo gallery, specifications, variants), enquiry list, about, contact, footer; SEO files; static deployment.
Out: backend, database, authentication, accounts, CMS, admin, checkout, payments, prices, stock, shipping, tax, reviews, testimonials, blog, chatbot, analytics, a form that submits to a server.

## 4. Catalogue
- The 14 supplied categories are grouped into four customer-facing sections, defined as data in src/data/categories.ts. (The owner's catalogue lists two divisions; the four sections are the project owner's later choice. Grouping is a classification only and must stay a one-line data change.)
  - Industrial hardware: Industrial Pipes and Tubes; Pipe Fittings and Flanges; Industrial Valves and Flow Meters; Structural Steel; Fasteners and Anchor Hardware; Hydraulic Accessories and Seals.
  - Welding consumables: Welding Electrodes; MIG, TIG and Flux-Cored Wires; Welding Accessories; Abrasives and Grinding Products.
  - Safety accessories: Personal Protective Equipment (PPE).
  - Power tools: Welding Machines; Welding Automation and Productivity Equipment; Cutting Equipment and Gas Systems.
- PROVISIONAL: the placement of Welding Accessories, Abrasives and Grinding Products, Welding Machines, Welding Automation and Productivity Equipment, and Cutting Equipment and Gas Systems is not confirmed. Mark it with a TODO(confirm) comment in categories.ts. The 14 category names are fixed; do not rename, merge or add categories.
- A product has a categoryId. Its section is derived from its category and is never stored on the product. No emoji in section names.
- Products come only from the supplied catalogue files and are stored in src/data/products.ts. Copy values exactly; do not rewrite, "improve" or complete them. Fields without data are omitted, never filled.
- Images are real photographs supplied by the owner, referenced from src/assets/images/products/<product-slug>/. Alt text describes what is visible in that photo and uses only facts supplied.

## 5. Views and navigation (no router library)
- Home sections use plain anchors: #products, #about, #contact.
- Views use hash paths: `#/product/<slug>` (product detail) and `#/enquiry` (enquiry list). A tiny hook reads location.hash; anything starting with `#/` is a view, anything else is the home page.
- A view replaces the main content (header and footer stay). On opening a view: focus moves to its h1, document.title updates. On returning home: restore the previous scroll position. The browser back button must work. Unknown product slug: show a clear "product not found" state with a link back to the catalogue.
- The header is sticky and slim, so the enquiry list is always one tap away. There is no floating basket button.

## 6. Enquiry system
- Two channels only: WhatsApp (https://wa.me/<digits>?text=...) and Gmail compose (https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...) with a mailto: fallback link.
- Three entry points: (a) general enquiry from the contact section and the empty enquiry list; (b) single product ("Enquire about this product") from the detail view; (c) consolidated enquiry from the enquiry list. (c) must produce ONE message or email containing every selected product.
- The enquiry list stores only product ids, variant ids and quantities (localStorage, versioned key), validated against the catalogue. Customer message text and contact details are never stored.
- Quantity: shown only for products with quantityEnabled. Variant: shown only for products that have variants.
- If a URL would exceed ENQUIRY_URL_MAX_LENGTH, show "Copy enquiry text" as the primary path with clear confirmation. Never truncate the list.
- Wording must be honest: the buttons open a drafted message; nothing is sent until the customer sends it. The site does not receive or store enquiries.
- Message formats are specified in the phase prompts (Day 2). Messages never contain "undefined" or empty lines.

## 7. Quality bar (definition of done)
`npm run check` passes (typecheck, lint, tests, build); `npm audit --omit=dev` shows no known vulnerabilities or each is explained; no console errors; keyboard-only operation of the whole journey; layout verified at 320, 375, 390, 768, 1024 and 1440px with no horizontal scroll; Lighthouse targets Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+ (targets, not guarantees; never trade accessibility for a score).

## 8. Open items (as of project start)
WhatsApp number; logo and favicon; product catalogue and photos; production domain; whether GSTIN is shown publicly (default: shown in contact section and footer); meaning of "quality authentication" and "applicable industrial standards" (use the words as supplied until the owner clarifies); the section placement of five categories (see section 4).