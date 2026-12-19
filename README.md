# Mayank Enterprise — website

Frontend-only product catalogue and quotation-enquiry site for Mayank Enterprise, an industrial
trader and distributor in GIDC, Vapi, Gujarat.

No backend, no database, no checkout. The site builds a drafted WhatsApp or email enquiry and the
customer sends it.

## Routes

| Path | Page |
|---|---|
| `/` | Home: hero, brands strip, categories, featured products, strengths, industries, enquiry band, contact |
| `/products` | Full catalogue with search, main category and subcategory filters |
| `/products/industrial-hardware` | Industrial Hardware catalogue |
| `/products/welding-consumables` | Welding Consumables catalogue |
| `/products/safety-accessories` | Safety Accessories catalogue |
| `/products/machines-and-equipment` | Machines and Equipment catalogue |
| `/product/:slug` | Product detail with gallery, variants and specifications |
| `/enquiry` | Enquiry list and drafted WhatsApp/email enquiry |

Unknown paths show a friendly not-found page with links to home and products.

## Requirements

- Node.js 22 or later
- npm

## Install

```bash
npm install
```

## Dev server

```bash
npm run dev
```

The site opens on http://127.0.0.1:5173.

## Check

Runs typecheck (project references, `tsc -b`), lint, tests and the production build.

```bash
npm run check
```

Run one step on its own:

```bash
npm run typecheck
npm run lint
npm run test
```

## Build and preview

```bash
npm run build
npm run preview
```

The static output goes to `dist/`.

## Hero photo

No hero photo is set yet; the hero stays text-only.
To add one, put the WebP file in `public/images/`, then set `site.heroImage` in `src/config/site.ts` with its path, width and height.
Alt text is required in `heroImage.alt`.

## Hosting

- Vercel: `vercel.json` rewrites every path to `/index.html`.
- Netlify: `public/_redirects` contains `/* /index.html 200`.
- `public/robots.txt` and `public/sitemap.xml` exist. Replace the placeholder `example.com`
  domain with the production domain before launch (TODO(confirm)).

## Where things live

- `src/config/business.ts` — business facts (from `_source/business-info.md`)
- `src/config/site.ts` — navigation and site copy
- `src/data/categories.ts` — four main categories and 14 catalogue subcategories
- `src/data/products.ts` — single product data source
- `src/pages/` — route pages
- `src/components/catalogue/Catalog.tsx` — one catalogue component reused on `/products` and category routes
- `src/components/{layout,sections,products,enquiry,ui}` — UI components
- `src/lib/` — enquiry message and URL builders, basket storage, filtering, gallery helpers
- `src/state/EnquiryContext.tsx` — enquiry list state
- `src/styles/theme.css` — design tokens; components use only these
- `src/hooks/usePageMeta.ts` — per-route title and meta description

Source documents: `AGENTS.md`, `docs/PROJECT_BRIEF.md`, `docs/DESIGN.md`.
