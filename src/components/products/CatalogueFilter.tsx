import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { productCategories } from "../../data/categories";
import { getSubcategories } from "../../lib/catalogue";
import type { ProductFilter } from "../../lib/catalogueFilter";

interface FilterButtonProps {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}

function FilterButton({ selected, onClick, children }: FilterButtonProps) {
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

interface FilterRowProps {
  label: string;
  /** A change of this value scrolls the selected button into view. */
  activeKey: string;
  children: ReactNode;
}

/** One row: a scroll strip on a narrow screen, wrapped buttons from md up. */
function FilterRow({ label, activeKey, children }: FilterRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    // Nothing to reveal when the row fits, and never scroll the page sideways.
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const selected = row.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!selected) return;
    row.scrollLeft = Math.max(0, selected.offsetLeft - (row.clientWidth - selected.offsetWidth) / 2);
  }, [activeKey]);

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={label}
      className="relative flex flex-nowrap gap-2 overflow-x-auto py-1 md:flex-wrap md:overflow-visible"
    >
      {children}
    </div>
  );
}

interface CatalogueFilterProps {
  filter: ProductFilter;
  onChange: (next: ProductFilter) => void;
}

/** The main-category row, and the subcategory row of the chosen category. */
export function CatalogueFilter({ filter, onChange }: CatalogueFilterProps) {
  const subcategories = filter.category ? getSubcategories(filter.category) : [];
  const showSubcategoryRow = subcategories.length >= 2;

  return (
    <div className="space-y-2">
      <FilterRow label="Category" activeKey={filter.category ?? "all"}>
        <FilterButton
          selected={!filter.category}
          onClick={() => onChange({ ...filter, category: undefined, subcategoryId: undefined })}
        >
          All
        </FilterButton>
        {productCategories.map((category) => (
          <FilterButton
            key={category.slug}
            selected={filter.category === category.slug}
            onClick={() =>
              onChange({ ...filter, category: category.slug, subcategoryId: undefined })
            }
          >
            {category.name}
          </FilterButton>
        ))}
      </FilterRow>

      {showSubcategoryRow && (
        <FilterRow
          label="Subcategory"
          activeKey={`${filter.category ?? ""}:${filter.subcategoryId ?? "all"}`}
        >
          <FilterButton
            selected={!filter.subcategoryId}
            onClick={() => onChange({ ...filter, subcategoryId: undefined })}
          >
            All in this category
          </FilterButton>
          {subcategories.map((subcategory) => (
            <FilterButton
              key={subcategory.id}
              selected={filter.subcategoryId === subcategory.id}
              onClick={() => onChange({ ...filter, subcategoryId: subcategory.id })}
            >
              {subcategory.name}
            </FilterButton>
          ))}
        </FilterRow>
      )}
    </div>
  );
}
