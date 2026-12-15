import type { Product } from "../../types";
import { ProductCard } from "./ProductCard";

/** The result count, then the cards: one column, two, three. */
export function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <div className="mt-6">
      <p aria-live="polite" className="text-sm text-muted">
        {products.length === 1 ? "1 product" : `${products.length} products`}
      </p>
      <ul className="mt-3 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}
