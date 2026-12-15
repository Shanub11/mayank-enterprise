import { Link } from "react-router-dom";
import { products } from "../../data/products";
import { getFeaturedProducts } from "../../lib/catalogue";
import { ProductCard } from "../products/ProductCard";

/** Six featured products, using the same card as the catalogue. */
export function FeaturedProducts() {
  const featured = getFeaturedProducts(products);

  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-surface py-section-mobile md:py-section-desktop"
    >
      <div className="mx-auto max-w-page px-gutter-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="featured-heading" tabIndex={-1}>
            Featured products
          </h2>
          <Link
            to="/products"
            className="inline-flex min-h-11 items-center text-sm font-medium text-forest underline underline-offset-2"
          >
            View all products
          </Link>
        </div>
        <ul className="mt-6 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
