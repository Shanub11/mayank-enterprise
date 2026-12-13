import { categories, sections } from "../data/categories";
import type { Category, Product, Section } from "../types";

/** A category by its id, or undefined when the id is unknown. */
export function getCategory(categoryId: string): Category | undefined {
  return categories.find((category) => category.id === categoryId);
}

/** A product by its id, or undefined when the id is unknown. */
export function getProduct(products: readonly Product[], productId: string): Product | undefined {
  return products.find((product) => product.id === productId);
}

/** The section a category belongs to, or undefined for an unknown category id. */
export function getSectionForCategory(categoryId: string): Section | undefined {
  const category = getCategory(categoryId);
  if (!category) return undefined;
  return sections.find((section) => section.id === category.sectionId);
}

/** The categories of one section, in their display order. */
export function getCategoriesForSection(sectionId: string): Category[] {
  return categories
    .filter((category) => category.sectionId === sectionId)
    .sort((a, b) => a.order - b.order);
}
