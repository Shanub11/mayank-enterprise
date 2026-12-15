import type { Product } from "../types";
import { getCategory, getProductCategory } from "./catalogue";

/** The query is cut here so a shared link stays short. */
export const MAX_QUERY_LENGTH = 80;

export interface ProductFilter {
  /** Main category slug. */
  category?: string;
  /** Catalogue category id (subcategory). */
  subcategoryId?: string;
  query?: string;
}

/** An empty query, or a blank one, means "no search term". */
export function cleanQuery(value: string | null): string | undefined {
  if (value === null) return undefined;
  const query = value.trim().slice(0, MAX_QUERY_LENGTH);
  return query === "" ? undefined : query;
}

/** Read `?category=...&subcategory=...&q=...` into a checked filter. */
export function parseFilter(search: string): ProductFilter {
  const params = new URLSearchParams(search);
  const filter: ProductFilter = {};

  const rawCategory = params.get("category");
  const category = rawCategory ? getProductCategory(rawCategory) : undefined;
  if (category) filter.category = category.slug;

  const rawSubcategory = params.get("subcategory");
  const subcategory = rawSubcategory ? getCategory(rawSubcategory) : undefined;
  if (subcategory) filter.subcategoryId = subcategory.id;

  const query = cleanQuery(params.get("q"));
  if (query) filter.query = query;

  return filter;
}

/** Write a filter as a search string. Empty values are left out. */
export function serializeFilter(filter: ProductFilter): string {
  const params = new URLSearchParams();
  if (filter.category) params.set("category", filter.category);
  if (filter.subcategoryId) params.set("subcategory", filter.subcategoryId);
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
  const parts = [product.name, product.shortDescription, product.subcategory];
  const category = getCategory(product.categoryId);
  if (category) parts.push(category.name);
  for (const variant of product.variants ?? []) parts.push(variant.name);
  for (const specification of product.specifications ?? []) parts.push(specification.value);
  return parts.join(" ").toLowerCase();
}

/**
 * The products that pass the filter. Every search term must match. A
 * subcategory outside the chosen main category matches nothing.
 */
export function filterProducts(products: readonly Product[], filter: ProductFilter): Product[] {
  const terms = queryTerms(filter.query);
  const categorySlug =
    filter.category && getProductCategory(filter.category) ? filter.category : undefined;

  return products.filter((product) => {
    if (filter.category && categorySlug === undefined) return false;
    if (categorySlug && product.category !== categorySlug) return false;
    if (filter.subcategoryId && product.categoryId !== filter.subcategoryId) return false;
    if (terms.length === 0) return true;

    const haystack = productHaystack(product);
    return terms.every((term) => haystack.includes(term));
  });
}
