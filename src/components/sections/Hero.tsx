import { Link } from "react-router-dom";
import type { MouseEvent } from "react";
import { site } from "../../config/site";
import { productCategories } from "../../data/categories";
import { useCatalogueFilter } from "../../hooks/useCatalogueFilter";
import { getSubcategories } from "../../lib/catalogue";
import { serializeFilter } from "../../lib/catalogueFilter";
import type { ProductFilter } from "../../lib/catalogueFilter";
import { isPlainLeftClick } from "../../lib/utils";

const categoryLinkClass =
  "inline-flex min-h-11 items-center py-1 text-sm text-forest underline underline-offset-2";
const sectionLinkClass =
  "inline-flex min-h-11 items-center font-heading text-md font-semibold text-forest underline underline-offset-2";

// Set in the catalogue section, which owns the products heading.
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
            <Link
              to="/products"
              className="inline-flex min-h-11 items-center rounded-control bg-forest px-5 font-medium text-surface"
            >
              Browse products
            </Link>
            <Link
              to="/enquiry"
              className="inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-5 font-medium text-ink"
            >
              Open enquiry list
            </Link>
          </div>
        </div>

        <nav aria-label="Product range">
          <ul className="space-y-5">
            {productCategories.map((section) => (
              <li key={section.slug}>
                <a
                  href={`?section=${section.slug}#products`}
                  onClick={selectFilter({ category: section.slug })}
                  className={sectionLinkClass}
                >
                  {section.name}
                </a>
                <ul className="mt-1">
                  {getSubcategories(section.slug).map((category) => (
                    <li key={category.id}>
                      <a
                        href={`?section=${section.slug}&category=${category.id}#products`}
                        onClick={selectFilter({
                          category: section.slug,
                          subcategoryId: category.id,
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
