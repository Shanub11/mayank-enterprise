import { useId, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { productCategories } from "../../data/categories";
import { products } from "../../data/products";
import { cleanQuery, filterProducts, MAX_QUERY_LENGTH } from "../../lib/catalogueFilter";
import { getSubcategories } from "../../lib/catalogue";
import type { Product, ProductCategory, ProductCategorySlug } from "../../types";
import { ProductCard } from "../products/ProductCard";
import { SearchField } from "../products/SearchField";
import { PageHeader } from "../ui/PageHeader";
import { SubcategorySelect } from "./SubcategorySelect";

export const PAGE_SIZE = 12;

interface CategoryButtonProps {
  selected: boolean;
  onClick: () => void;
  children: string;
}

function CategoryButton({ selected, onClick, children }: CategoryButtonProps) {
  const tone = selected
    ? "border-navy bg-navy text-surface hover:bg-navy-light"
    : "border-edge bg-surface text-ink hover:border-navy";
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-control border px-3 text-ui font-medium transition-colors duration-150 pointer-fine:h-9 ${tone}`}
    >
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
  // The dropdown is hidden when the scope has fewer than two subcategories.
  const showSubcategory = subcategoryOptions.length >= 2;
  const hasFilterPanel = !presetCategory || showSubcategory;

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

  const breadcrumbs = presetCategory
    ? [
        { label: "Home", to: "/" },
        { label: "Products", to: "/products" },
        { label: presetCategory.name },
      ]
    : [{ label: "Home", to: "/" }, { label: "Products" }];

  return (
    <div className="mx-auto max-w-page px-gutter-sm pb-section-mobile md:pb-section-desktop">
      <PageHeader
        breadcrumbs={breadcrumbs}
        title={presetCategory ? presetCategory.name : "Products"}
        description={
          presetCategory
            ? presetCategory.description
            : "Industrial piping, valves, structural steel, fasteners, welding consumables and machinery, automation equipment, cutting tools, abrasives and PPE."
        }
        meta={
          presetCategory
            ? scope.length === 1
              ? "1 product"
              : `${scope.length} products`
            : undefined
        }
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="flex min-w-0 flex-col gap-3 md:flex-row md:items-end lg:col-span-2">
          <SearchField value={query} onChange={setQuery} />
          {showSubcategory && (
            <div className="hidden w-[280px] shrink-0 md:block">
              <SubcategorySelect
                activeCategory={activeCategory}
                value={subcategoryId}
                onChange={setSubcategory}
              />
            </div>
          )}
        </div>

        {hasFilterPanel && (
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls={panelId}
            onClick={() => setFiltersOpen((open) => !open)}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-navy md:hidden"
          >
            Filters
            {activeFilterCount > 0 && (
              <span className="spec-values rounded-plate bg-navy px-1.5 text-xs text-surface">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}

        {hasFilterPanel && (
          <div
            id={panelId}
            className={`${filtersOpen ? "block" : "hidden"} md:block lg:col-start-1 lg:row-start-2`}
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              {!presetCategory && (
                <div
                  role="group"
                  aria-label="Main category"
                  className="flex flex-wrap gap-2 md:flex-nowrap"
                >
                  <CategoryButton
                    selected={!selectedCategory}
                    onClick={() => selectCategory(undefined)}
                  >
                    All
                  </CategoryButton>
                  {productCategories.map((category) => (
                    <CategoryButton
                      key={category.slug}
                      selected={selectedCategory === category.slug}
                      onClick={() => selectCategory(category.slug)}
                    >
                      {category.name}
                    </CategoryButton>
                  ))}
                </div>
              )}
              {showSubcategory && (
                <div className="md:hidden">
                  <SubcategorySelect
                    activeCategory={activeCategory}
                    value={subcategoryId}
                    onChange={setSubcategory}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:justify-self-end lg:col-start-2 lg:row-start-2">
          <p aria-live="polite" className="text-sm text-muted">
            Showing {visible.length} of {matched.length}{" "}
            {matched.length === 1 ? "product" : "products"}
          </p>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-11 items-center text-sm font-medium text-navy underline underline-offset-2 pointer-fine:h-9"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {visible.length > 0 ? (
        <>
          <ul className="mt-4 grid list-none grid-cols-1 gap-4 p-0 min-[480px]:grid-cols-2 md:grid-cols-3 wide:grid-cols-4">
            {visible.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>

          {limit < matched.length && (
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setLimitState({ key: filterKey, limit: limit + PAGE_SIZE })}
                className="inline-flex h-11 items-center rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-navy pointer-fine:h-9"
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
              className="mt-4 inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-ink"
            >
              Reset filters
            </button>
          )}
          <p className="mt-4 text-sm">
            Looking for something else?{" "}
            <Link to="/#contact" className="text-ui font-medium text-navy underline underline-offset-2">
              Contact Mayank Enterprise
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
