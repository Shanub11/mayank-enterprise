import type { MouseEvent } from "react";
import { site } from "../../config/site";
import { sections } from "../../data/categories";
import { useCatalogueFilter } from "../../hooks/useCatalogueFilter";
import { getCategoriesForSection } from "../../lib/catalogue";
import { serializeFilter } from "../../lib/catalogueFilter";
import type { ProductFilter } from "../../lib/catalogueFilter";
import { isPlainLeftClick } from "../../lib/utils";

const categoryLinkClass =
  "inline-flex min-h-11 items-center py-1 text-sm text-machine underline underline-offset-2";
const sectionLinkClass =
  "inline-flex min-h-11 items-center font-heading text-md font-semibold text-machine underline underline-offset-2";

// Set in sections/Products.tsx, which owns the catalogue heading.
const PRODUCTS_HEADING_ID = "products-heading";

export function Hero() {
  const [, setFilter] = useCatalogueFilter();

  const selectFilter = (next: ProductFilter) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    setFilter(next);
    // Keep the anchor in the URL, so a reload or a copied link still lands here.
    window.history.replaceState(window.history.state, "", `${serializeFilter(next)}#products`);
    document.getElementById("products")?.scrollIntoView();
    document.getElementById(PRODUCTS_HEADING_ID)?.focus({ preventScroll: true });
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:gap-12">
        <div>
          <h1 id="hero-heading" tabIndex={-1}>
            {site.hero.headline}
          </h1>
          <p className="mt-5 text-md">{site.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#products"
              className="inline-flex min-h-11 items-center rounded-control bg-machine px-5 font-medium text-surface"
            >
              Browse products
            </a>
            <a
              href="#/enquiry"
              className="inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-5 font-medium text-ink"
            >
              Open enquiry list
            </a>
          </div>
        </div>

        <nav aria-label="Product range">
          <ul className="space-y-5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`?section=${section.id}#products`}
                  onClick={selectFilter({ sectionId: section.id })}
                  className={sectionLinkClass}
                >
                  {section.name}
                </a>
                <ul className="mt-1">
                  {getCategoriesForSection(section.id).map((category) => (
                    <li key={category.id}>
                      <a
                        href={`?section=${section.id}&category=${category.id}#products`}
                        onClick={selectFilter({
                          sectionId: section.id,
                          categoryId: category.id,
                        })}
                        className={categoryLinkClass}
                      >
                        {category.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
