import { products } from "../../data/products";
import { getFeaturedProducts } from "../../lib/catalogue";
import { ProductCard } from "../products/ProductCard";
import { Section } from "../ui/Section";
import { SectionHeader } from "./SectionHeader";

/** Six featured products rendered as stacked ProductCard cards. */
export function FeaturedProducts() {
  const featured = getFeaturedProducts(products);

  return (
    <Section labelledBy="featured-heading" background="surface">
      <SectionHeader
        headingId="featured-heading"
        title="Featured products"
        link={{ label: "View all products", to: "/products" }}
      />
      <ul className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((product) => (
          <li key={product.id} className="flex">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
