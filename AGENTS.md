# Mayank Enterprise website — rules for all coding agents

Read this file fully, then docs/PROJECT_BRIEF.md and docs/DESIGN.md, before every task.
Precedence: this file wins on engineering rules, docs/DESIGN.md on visuals and copy, docs/PROJECT_BRIEF.md on business facts and scope.

## Project
Single-page, frontend-only industrial product catalogue and quotation-enquiry website for Mayank Enterprise (GIDC, Vapi, Gujarat). It is NOT ecommerce: no backend, database, auth, CMS, checkout, payments, prices or order totals.

## Source of truth
- Business facts live in src/config/business.ts (originals in _source/business-info.md). Products live in src/data/ (originals in _source/catalogue/).
- NEVER invent: business facts, specifications, brands, prices, stock, warranties, certifications, awards, testimonials, statistics, contact details, opening hours. Never use stock photos as product photos.
- Missing information: put `// TODO(confirm): <what is missing>` in code and list it in your report. Do not guess.
- The business's stated strengths (genuine materials, quality authentication, applicable industrial standards, competitive pricing, manufacturer sourcing, timely dispatch) may be shown only as the business's own stated strengths, in those words. Never present them as certifications, never name specific standards.

## Stack (fixed)
React + TypeScript (strict) + Vite + Tailwind CSS + lucide-react + react-router-dom (pinned). Vitest for logic tests. One self-hosted heading font via @fontsource and a system body font (see docs/DESIGN.md).
No other runtime dependency without asking first, no UI kits, no animation libraries, no state libraries.

## Structure
src/config (business.ts, site.ts) · src/data (products.ts, categories.ts) · src/pages (route pages) · src/hooks (usePageMeta) · src/types · src/lib (enquiry.ts, basketStorage.ts, catalogue.ts, catalogueFilter.ts, utils.ts) · src/state (EnquiryContext) · src/components/{layout,sections,catalogue,products,enquiry,ui} · src/styles
Content is separate from UI: components never hard-code business or product data. Updating the catalogue must never require editing components.

## Code quality
- TypeScript strict. No `any`, no `@ts-ignore`, no non-null assertions without a comment explaining why.
- Small focused components (aim under ~150 lines). No duplicated logic. No dead code, no commented-out code, no console.log.
- Render optional fields only when they have a value. Handle missing images and empty lists gracefully.
- Meaningful names. Comment only genuinely non-obvious logic.

## Security
- No dangerouslySetInnerHTML, eval, new Function, third-party scripts, analytics or secrets.
- ALL external URLs (wa.me, Gmail compose, mailto) are built only in src/lib/enquiry.ts: phone number digits-only, every parameter through encodeURIComponent.
- External links opened in a new tab use rel="noopener noreferrer".
- localStorage key `business-enquiry-basket-v1`. Store only {productId, variantId?, quantity?}. Validate everything on read against the current catalogue. Never store customer names, contact details or message text. Unavailable or corrupt storage must never crash the app (fall back to memory).
- Never claim an enquiry was sent. WhatsApp/email only open a pre-filled draft that the customer sends themselves.

## Accessibility (WCAG 2.2 AA)
- Semantic landmarks, exactly one h1 per view, ordered headings. Native <button>/<a>, never clickable divs.
- Visible focus indicators; text contrast at least 4.5:1; non-text UI boundaries at least 3:1; primary touch targets at least 44px.
- Every image has meaningful alt text. Every input has a visible label.
- Route changes: scroll to top and move focus to the new view's h1 (tabindex="-1"), update document.title and meta description.
- Lightbox uses native <dialog>: focus moves in, returns to the trigger on close, Esc closes, arrow keys navigate.
- Basket count and add/remove feedback announced through an aria-live="polite" region.
- Respect prefers-reduced-motion.

## Design (summary; full rules in docs/DESIGN.md)
Understated, specific to industrial supply. No gradients, glassmorphism, blur, glow, decorative blobs, parallax, decorative animation, or entrance animations on load. Colours, fonts, radii and spacing come only from the theme tokens; no ad-hoc hex values in components. Mobile-first; no horizontal scroll from 320px to 1440px. UI wording follows the copy rules in docs/DESIGN.md (the UI says "enquiry list", never "cart" or "basket").

## Performance
Images: fixed aspect-ratio boxes, width/height attributes, no distortion, loading="lazy" below the fold, WebP. No large libraries.

## Workflow
- Do only the task you are given. Do not refactor, restyle or rename unrelated files. Inspect existing code before editing; preserve working behaviour.
- Before finishing, run `npm run check` (typecheck + lint + test + build). Fix failures. Never claim something passed unless you ran it in this session.
- End every task with this report:
  1. Files created/changed
  2. Commands run and their actual results (paste the output tail)
  3. What was NOT verified (for example real-browser testing)
  4. TODO(confirm) items
  5. Any deviation from the instructions, and why
- If instructions conflict or information is missing, stop and ask instead of improvising.
