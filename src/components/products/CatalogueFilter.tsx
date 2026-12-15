import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { sections } from "../../data/categories";
import { getCategoriesForSection } from "../../lib/catalogue";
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
        selected ? "border-machine bg-machine text-surface" : "border-edge bg-surface text-ink"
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

/** The section row, and the category row of the chosen section. */
export function CatalogueFilter({ filter, onChange }: CatalogueFilterProps) {
  const sectionCategories = filter.sectionId ? getCategoriesForSection(filter.sectionId) : [];
  const showCategoryRow = sectionCategories.length >= 2;

  return (
    <div className="space-y-2">
      <FilterRow label="Section" activeKey={filter.sectionId ?? "all"}>
        <FilterButton
          selected={!filter.sectionId}
          onClick={() => onChange({ ...filter, sectionId: undefined, categoryId: undefined })}
        >
          All
        </FilterButton>
        {sections.map((section) => (
          <FilterButton
            key={section.id}
            selected={filter.sectionId === section.id}
            onClick={() => onChange({ ...filter, sectionId: section.id, categoryId: undefined })}
          >
            {section.name}
          </FilterButton>
        ))}
      </FilterRow>

      {showCategoryRow && (
        <FilterRow
          label="Category"
          activeKey={`${filter.sectionId ?? ""}:${filter.categoryId ?? "all"}`}
        >
          <FilterButton
            selected={!filter.categoryId}
            onClick={() => onChange({ ...filter, categoryId: undefined })}
          >
            All in this section
          </FilterButton>
          {sectionCategories.map((category) => (
            <FilterButton
              key={category.id}
              selected={filter.categoryId === category.id}
              onClick={() => onChange({ ...filter, categoryId: category.id })}
            >
              {category.name}
            </FilterButton>
          ))}
        </FilterRow>
      )}
    </div>
  );
}
