import type { Product } from "../types";
import { sections } from "../data/categories";
import { getCategory, getSectionForCategory } from "./catalogue";

/** The query is cut here so a shared link stays short. */
export const MAX_QUERY_LENGTH = 80;

export interface ProductFilter {
  sectionId?: string;
  categoryId?: string;
  query?: string;
}

/** An empty query, or a blank one, means "no search term". */
function cleanQuery(value: string | null): string | undefined {
  if (value === null) return undefined;
  const query = value.trim().slice(0, MAX_QUERY_LENGTH);
  return query === "" ? undefined : query;
}

/**
 * Read "?section=...&category=...&q=..." into a checked filter. An unknown
 * section or category is ignored, and a category outside the given section is
 * ignored. A category on its own also brings its section.
 */
export function parseFilter(search: string): ProductFilter {
  const params = new URLSearchParams(search);
  const filter: ProductFilter = {};

  const rawSection = params.get("section");
  const section = rawSection
    ? sections.find((candidate) => candidate.id === rawSection)
    : undefined;
  if (section) filter.sectionId = section.id;

  const rawCategory = params.get("category");
  const category = rawCategory ? getCategory(rawCategory) : undefined;
  if (category && (filter.sectionId === undefined || category.sectionId === filter.sectionId)) {
    filter.categoryId = category.id;
    filter.sectionId = category.sectionId;
  }

  const query = cleanQuery(params.get("q"));
  if (query) filter.query = query;

  return filter;
}

/** Write a filter as a search string. Empty values are left out. */
export function serializeFilter(filter: ProductFilter): string {
  const params = new URLSearchParams();
  if (filter.sectionId) params.set("section", filter.sectionId);
  if (filter.categoryId) params.set("category", filter.categoryId);
  const query = cleanQuery(filter.query ?? null);
  if (query) params.set("q", query);

  const search = params.toString();
  return search ? `?${search}` : "";
}

function queryTerms(query: string | undefined): string[] {
  if (!query) return [];
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term !== "");
}

/** Everything a search term may match, in one lower-case string. */
function productHaystack(product: Product): string {
  const parts = [
    product.name,
    product.shortDescription,
    getCategory(product.categoryId)?.name ?? "",
  ];
  for (const variant of product.variants ?? []) parts.push(variant.name);
  for (const specification of product.specifications ?? []) parts.push(specification.value);
  return parts.join(" ").toLowerCase();
}

/**
 * The products that pass the filter. The section comes from the product's
 * category, never from the product itself. Every search term must match.
 */
export function filterProducts(
  products: readonly Product[],
  filter: ProductFilter,
): Product[] {
  const terms = queryTerms(filter.query);

  return products.filter((product) => {
    if (filter.sectionId && getSectionForCategory(product.categoryId)?.id !== filter.sectionId) {
      return false;
    }
    if (filter.categoryId && product.categoryId !== filter.categoryId) return false;
    if (terms.length === 0) return true;

    const haystack = productHaystack(product);
    return terms.every((term) => haystack.includes(term));
  });
}
