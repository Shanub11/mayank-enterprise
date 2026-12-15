import { products } from "../../data/products";
import { useCatalogueFilter } from "../../hooks/useCatalogueFilter";
import { filterProducts } from "../../lib/catalogueFilter";
import { EnquiryActions } from "../enquiry/EnquiryActions";
import { CatalogueFilter } from "../products/CatalogueFilter";
import { ProductGrid } from "../products/ProductGrid";
import { SearchField } from "../products/SearchField";

/** Shown when the filter or the search leaves nothing. */
function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mt-8 rounded-plate border border-weld bg-surface p-6">
      <p className="text-md">
        No products match. Try another section or search, or send a general enquiry.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-4 inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 font-medium text-ink"
      >
        Clear filters
      </button>
      <div className="mt-6">
        <EnquiryActions kind="general" />
      </div>
    </div>
  );
}

export function Products() {
  const [filter, setFilter] = useCatalogueFilter();
  const visible = filterProducts(products, filter);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="mx-auto max-w-page scroll-mt-16 px-gutter-sm py-section-mobile md:scroll-mt-20 md:py-section-desktop"
    >
      <h2 id="products-heading" tabIndex={-1} className="scroll-mt-16 md:scroll-mt-20">
        Products
      </h2>

      <div className="mt-6 space-y-4">
        <SearchField
          value={filter.query ?? ""}
          onChange={(query) => setFilter({ ...filter, query: query === "" ? undefined : query })}
        />
        <CatalogueFilter filter={filter} onChange={setFilter} />
      </div>

      {visible.length > 0 ? (
        <ProductGrid products={visible} />
      ) : (
        <EmptyState onClear={() => setFilter({})} />
      )}
    </section>
  );
}
