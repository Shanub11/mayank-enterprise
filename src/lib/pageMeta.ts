import { productCategories } from "../data/categories";
import type { Product, ProductCategory } from "../types";

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

export const HOME_META: PageMeta = {
  title: "Mayank Enterprise | Industrial Supplies in Vapi",
  description:
    "Mayank Enterprise supplies piping, valves, steel, fasteners, welding supplies, machinery, automation, tools, abrasives and PPE in GIDC, Vapi, Gujarat.",
};

export const PRODUCTS_META: PageMeta = {
  title: "Products | Mayank Enterprise",
  description:
    "Browse industrial hardware, welding consumables, safety accessories and power tools supplied by Mayank Enterprise in GIDC, Vapi.",
};

export const ENQUIRY_META: PageMeta = {
  title: "Enquiry list | Mayank Enterprise",
  description:
    "Review your enquiry list and prepare one enquiry to Mayank Enterprise by WhatsApp or email.",
  noindex: true,
};

export const NOT_FOUND_META: PageMeta = {
  title: "Page not found | Mayank Enterprise",
  description:
    "This page does not exist. Return to the Mayank Enterprise home page or product list.",
  noindex: true,
};

export function getCategoryMeta(category: ProductCategory): PageMeta {
  return {
    title: `${category.name} | Mayank Enterprise`,
    description: category.description,
  };
}

export function getProductMeta(product: Product): PageMeta {
  return {
    title: `${product.name} | Mayank Enterprise`,
    description: product.shortDescription,
  };
}

export function getAllRouteMeta(products: readonly Product[]): PageMeta[] {
  return [
    HOME_META,
    PRODUCTS_META,
    ...productCategories.map(getCategoryMeta),
    ENQUIRY_META,
    ...products.map(getProductMeta),
    NOT_FOUND_META,
  ];
}
