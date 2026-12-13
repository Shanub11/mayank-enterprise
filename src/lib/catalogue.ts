import { categories, sections } from "../data/categories";
import type { Category, Section } from "../types";

/** The section a category belongs to, or undefined for an unknown category id. */
export function getSectionForCategory(categoryId: string): Section | undefined {
  const category = categories.find((item) => item.id === categoryId);
  if (!category) return undefined;
  return sections.find((section) => section.id === category.sectionId);
}

/** The categories of one section, in their display order. */
export function getCategoriesForSection(sectionId: string): Category[] {
  return categories
    .filter((category) => category.sectionId === sectionId)
    .sort((a, b) => a.order - b.order);
}
