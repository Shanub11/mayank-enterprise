import { products } from "../../data/products";
import { getFeaturedProducts } from "../../lib/catalogue";
import { ProductCard } from "../products/ProductCard";
import { SectionHeader } from "./SectionHeader";

/** Six featured products rendered with the standard ProductCard. */
export function FeaturedProducts() {
  const featured = getFeaturedProducts(products);

  return (
    <section
      aria-labelledby="featured-heading"
      className="border-y border-line bg-surface py-section-mobile md:py-section-desktop"
    >
      <div className="mx-auto max-w-page px-gutter-sm">
        <SectionHeader
          headingId="featured-heading"
          title="Featured products"
          link={{ label: "View all products", to: "/products" }}
        />
        <ul className="grid list-none grid-cols-1 gap-4 p-0 min-[480px]:grid-cols-2 md:grid-cols-3">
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
