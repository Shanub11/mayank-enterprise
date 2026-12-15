import { Link } from "react-router-dom";
import { productCategories } from "../../data/categories";
import { products } from "../../data/products";
import { getProductsByCategory } from "../../lib/catalogue";

/** Four category cards, two by two on mobile, four across on desktop. */
export function CategoryCards() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-auto max-w-page scroll-mt-16 px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <h2 id="categories-heading" tabIndex={-1}>
        Categories
      </h2>
      <ul className="mt-6 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 lg:grid-cols-4">
        {productCategories.map((category) => {
          const count = getProductsByCategory(products, category.slug).length;
          return (
            <li key={category.slug} className="flex">
              <Link
                to={`/products/${category.slug}`}
                className="flex h-full w-full flex-col rounded-plate border border-line bg-surface p-4 transition-colors duration-150 hover:border-edge"
              >
                <h3 className="break-words font-heading">{category.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{category.description}</p>
                <span className="mt-4 text-sm font-medium text-forest">
                  {count === 1 ? "1 product" : `${count} products`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
