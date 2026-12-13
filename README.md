# Mayank Enterprise — website

Single-page, frontend-only product catalogue and quotation-enquiry site for Mayank Enterprise,
an industrial trader and distributor in GIDC, Vapi, Gujarat.

No backend, no database, no checkout. The site builds a drafted WhatsApp or email enquiry and the
customer sends it.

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

## Where things live

- `src/config/business.ts` — business facts (from `_source/business-info.md`)
- `src/data/` — categories and products (from `_source/catalogue/`)
- `src/styles/theme.css` — design tokens; components use only these
- `src/types/` — shared types

Source documents: `AGENTS.md`, `docs/PROJECT_BRIEF.md`, `docs/DESIGN.md`.
