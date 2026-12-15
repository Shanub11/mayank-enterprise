/**
 * Route paths and per-route SEO copy. Kept in one place so the router, the
 * sitemap and the page metadata agree.
 */

export const paths = {
  home: "/",
  products: "/products",
  productCategory: (slug: string) => `/products/${slug}`,
  product: (slug: string) => `/product/${slug}`,
  enquiry: "/enquiry",
} as const;

export const staticRoutes = [
  "/",
  "/products",
  "/products/industrial-hardware",
  "/products/welding-consumables",
  "/products/safety-accessories",
  "/products/power-tools",
] as const;
