import { useId } from "react";
import { productCategories } from "../../data/categories";
import { getSubcategories } from "../../lib/catalogue";
import type { ProductCategorySlug } from "../../types";

interface SubcategorySelectProps {
  activeCategory: ProductCategorySlug | undefined;
  value: string | undefined;
  onChange: (id: string | undefined) => void;
}

/**
 * Native subcategory picker. A selected main category lists only its own
 * subcategories; on All, the options are grouped under each main category.
 */
export function SubcategorySelect({ activeCategory, value, onChange }: SubcategorySelectProps) {
  const id = useId();
  const selectClass =
    "h-11 w-full rounded-control border border-edge bg-surface px-3 text-ui text-ink transition-colors duration-150 hover:border-ink md:h-10";

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm leading-ui text-muted">
        Subcategory
      </label>
      <select
        id={id}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value || undefined)}
        className={selectClass}
      >
        <option value="">All subcategories</option>
        {activeCategory
          ? getSubcategories(activeCategory).map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))
          : productCategories.map((category) => (
              <optgroup key={category.slug} label={category.name}>
                {getSubcategories(category.slug).map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </optgroup>
            ))}
      </select>
    </div>
  );
}
