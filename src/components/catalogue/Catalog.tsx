import { Check } from "lucide-react";
import { useId, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { productCategories } from "../../data/categories";
import { products } from "../../data/products";
import { cleanQuery, filterProducts, MAX_QUERY_LENGTH } from "../../lib/catalogueFilter";
import { getSubcategories } from "../../lib/catalogue";
import type { Product, ProductCategory, ProductCategorySlug } from "../../types";
import { ProductCard } from "../products/ProductCard";
import { SearchField } from "../products/SearchField";

export const PAGE_SIZE = 12;

interface FilterChipProps {
  selected: boolean;
  onClick: () => void;
  children: string;
}

function FilterChip({ selected, onClick, children }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex min-h-11 max-w-full shrink-0 items-center gap-2 rounded-control border px-4 text-left text-sm font-medium transition-colors duration-150 ${
        selected ? "border-forest bg-forest text-surface" : "border-edge bg-surface text-ink"
      }`}
    >
      {selected && <Check aria-hidden="true" className="size-4" />}
      {children}
    </button>
  );
}

/** The single catalogue view, reused on /products and on each category route. */
export function Catalog({ presetCategory }: { presetCategory?: ProductCategory }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategorySlug | undefined>(
    undefined,
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  const panelId = useId();

  const activeCategory = presetCategory?.slug ?? selectedCategory;
  const query = cleanQuery(searchParams.get("q") ?? null) ?? "";
  const rawSubcategory = searchParams.get("subcategory");
  const subcategoryOptions = activeCategory
    ? getSubcategories(activeCategory)
    : productCategories.flatMap((category) => getSubcategories(category.slug));
  const subcategoryId = subcategoryOptions.some((option) => option.id === rawSubcategory)
    ? (rawSubcategory ?? undefined)
    : undefined;

  const scope: readonly Product[] = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;
  const matched = filterProducts(scope, {
    ...(query ? { query } : {}),
    ...(subcategoryId ? { subcategoryId } : {}),
  });

  // The page limit belongs to the current filter state, so a new filter starts
  // at the first 12 results without an effect.
  const filterKey = `${activeCategory ?? "all"}|${subcategoryId ?? ""}|${query}`;
  const [limitState, setLimitState] = useState({ key: filterKey, limit: PAGE_SIZE });
  const limit = limitState.key === filterKey ? limitState.limit : PAGE_SIZE;
  const visible = matched.slice(0, limit);

  const activeFilterCount =
    (query ? 1 : 0) + (subcategoryId ? 1 : 0) + (!presetCategory && selectedCategory ? 1 : 0);

  const writeParams = (next: { q?: string; subcategory?: string }, replace: boolean) => {
    const params = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(next)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    setSearchParams(params, { replace });
  };

  const setQuery = (value: string) => {
    writeParams({ q: value.trim().slice(0, MAX_QUERY_LENGTH) }, true);
  };

  const setSubcategory = (id: string | undefined) => {
    writeParams({ subcategory: id }, false);
  };

  const selectCategory = (slug: ProductCategorySlug | undefined) => {
    setSelectedCategory(slug);
    writeParams({ subcategory: undefined }, false);
  };

  const resetFilters = () => {
    setSelectedCategory(undefined);
    setSearchParams(new URLSearchParams(), { replace: false });
  };

  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop">
      <h1 tabIndex={-1}>{presetCategory ? presetCategory.name : "Products"}</h1>
      <p className="mt-3 text-md">
        {presetCategory
          ? presetCategory.description
          : "Industrial piping, valves, structural steel, fasteners, welding consumables and machinery, automation equipment, cutting tools, abrasives and PPE."}
      </p>

      <div className="mt-6 space-y-4">
        <SearchField value={query} onChange={setQuery} />

        <button
          type="button"
          aria-expanded={filtersOpen}
          aria-controls={panelId}
          onClick={() => setFiltersOpen((open) => !open)}
          className="inline-flex min-h-11 items-center gap-2 rounded-control border border-edge bg-surface px-4 text-sm font-medium text-ink md:hidden"
        >
          Filters
          {activeFilterCount > 0 && (
            <span className="spec-values rounded-plate bg-forest px-1.5 text-xs text-surface">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div
          id={panelId}
          className={`${filtersOpen ? "block" : "hidden"} space-y-4 md:block`}
        >
          {!presetCategory && (
            <div role="group" aria-label="Main category" className="flex flex-wrap gap-2">
              <FilterChip
                selected={!selectedCategory}
                onClick={() => selectCategory(undefined)}
              >
                All
              </FilterChip>
              {productCategories.map((category) => (
                <FilterChip
                  key={category.slug}
                  selected={selectedCategory === category.slug}
                  onClick={() => selectCategory(category.slug)}
                >
                  {category.name}
                </FilterChip>
              ))}
            </div>
          )}

          {subcategoryOptions.length >= 2 && (
            <div role="group" aria-label="Subcategory" className="flex flex-wrap gap-2">
              <FilterChip
                selected={!subcategoryId}
                onClick={() => setSubcategory(undefined)}
              >
                All subcategories
              </FilterChip>
              {subcategoryOptions.map((option) => (
                <FilterChip
                  key={option.id}
                  selected={subcategoryId === option.id}
                  onClick={() => setSubcategory(option.id)}
                >
                  {option.name}
                </FilterChip>
              ))}
            </div>
          )}

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-2"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted">
        Showing {visible.length} of {matched.length} {matched.length === 1 ? "product" : "products"}
      </p>

      {visible.length > 0 ? (
        <>
          <ul className="mt-3 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>

          {limit < matched.length && (
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setLimitState({ key: filterKey, limit: limit + PAGE_SIZE })}
                className="inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-5 font-medium text-ink"
              >
                Load more products
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-4 rounded-plate border border-line bg-surface p-6">
          <p className="text-md">
            No products match these filters. Try another search or reset the filters.
          </p>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 font-medium text-ink"
            >
              Reset filters
            </button>
          )}
          <p className="mt-4 text-sm">
            Looking for something else?{" "}
            <Link to="/#contact" className="font-medium underline underline-offset-2">
              Contact Mayank Enterprise
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
